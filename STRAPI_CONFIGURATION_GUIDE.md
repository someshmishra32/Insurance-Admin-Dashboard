# 🔧 Strapi CMS Configuration Guide - Phase 3c

**Status**: Production Configuration  
**Date**: January 3, 2026  
**Phase**: 3c (Strapi Setup)

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [PostgreSQL Configuration](#postgresql-configuration)
3. [Redis Setup](#redis-setup)
4. [AWS S3 Integration](#aws-s3-integration)
5. [SMTP Email Configuration](#smtp-email-configuration)
6. [API Security & Tokens](#api-security--tokens)
7. [Environment Variables](#environment-variables)
8. [Strapi Admin Setup](#strapi-admin-setup)
9. [Webhook Configuration](#webhook-configuration)
10. [Testing & Verification](#testing--verification)

---

## Overview

This guide covers production setup of Strapi CMS with:
- PostgreSQL database (replaces SQLite)
- Redis caching layer
- AWS S3 for media storage
- SMTP for email delivery
- API security with tokens
- Webhook integration

**Estimated Time**: 2-3 hours

---

## PostgreSQL Configuration

### Option 1: Local PostgreSQL (Development)

```bash
# Install PostgreSQL (macOS)
brew install postgresql@16

# Start PostgreSQL service
brew services start postgresql@16

# Create database
createdb insurewise_db

# Create user
createuser insurewise_user
psql -U postgres -c "ALTER USER insurewise_user WITH PASSWORD 'secure_password_here';"
psql -U postgres -c "ALTER USER insurewise_user CREATEDB;"

# Verify connection
psql -U insurewise_user -d insurewise_db -h localhost
```

### Option 2: Docker PostgreSQL (Recommended)

```bash
# Start PostgreSQL in Docker
docker run --name insurewise-postgres \
  -e POSTGRES_USER=insurewise_user \
  -e POSTGRES_PASSWORD=secure_password \
  -e POSTGRES_DB=insurewise_db \
  -p 5432:5432 \
  -v postgres_data:/var/lib/postgresql/data \
  -d postgres:16-alpine

# Verify connection
docker exec -it insurewise-postgres psql -U insurewise_user -d insurewise_db

# View logs
docker logs insurewise-postgres
```

### Option 3: Cloud PostgreSQL (Production)

**Amazon RDS**:
```
Host: insurewise-db.xxxxx.us-east-1.rds.amazonaws.com
Port: 5432
Database: insurewise_db
Username: insurewise_user
Password: [secure password from AWS Secrets Manager]
SSL: Required
```

**Azure Database for PostgreSQL**:
```
Host: insurewise.postgres.database.azure.com
Port: 5432
Database: insurewise_db
Username: insurewise_user@insurewise
Password: [secure password from Key Vault]
SSL: Required
```

### Strapi Configuration

**File**: `strapi-cms/config/database.js`

```javascript
const path = require('path');

module.exports = ({ env }) => ({
  connection: {
    client: 'postgres',
    connection: {
      host: env('DATABASE_HOST', 'localhost'),
      port: env.int('DATABASE_PORT', 5432),
      database: env('DATABASE_NAME', 'insurewise_db'),
      user: env('DATABASE_USERNAME', 'insurewise_user'),
      password: env('DATABASE_PASSWORD', 'password'),
      ssl: env.bool('DATABASE_SSL', true),
      schema: env('DATABASE_SCHEMA', 'public'),
    },
    pool: {
      min: env.int('DATABASE_POOL_MIN', 2),
      max: env.int('DATABASE_POOL_MAX', 10),
      idleTimeoutMillis: env.int('DATABASE_POOL_IDLE_TIMEOUT', 30000),
      connectionTimeoutMillis: env.int('DATABASE_POOL_CONNECTION_TIMEOUT', 1000),
    },
    debug: env.bool('DATABASE_DEBUG', false),
  },
});
```

---

## Redis Setup

### Option 1: Local Redis (Development)

```bash
# Install Redis (macOS)
brew install redis

# Start Redis
brew services start redis

# Test connection
redis-cli ping
# Output: PONG

# View stats
redis-cli info
```

### Option 2: Docker Redis (Recommended)

```bash
# Start Redis in Docker
docker run --name insurewise-redis \
  -p 6379:6379 \
  -e REDIS_PASSWORD=redis_password \
  -v redis_data:/data \
  -d redis:7-alpine \
  redis-server --requirepass redis_password

# Test connection
docker exec insurewise-redis redis-cli -a redis_password ping
# Output: PONG
```

### Option 3: Cloud Redis (Production)

**AWS ElastiCache**:
```
Endpoint: insurewise.xxxxx.ng.0001.use1.cache.amazonaws.com:6379
Port: 6379
Auth Token: [from AWS console]
Encryption in Transit: Enabled
```

**Azure Cache for Redis**:
```
Host: insurewise.redis.cache.windows.net
Port: 6380 (or 6379)
Password: [from Azure portal]
SSL: Enabled
```

### Strapi Configuration

**File**: `strapi-cms/config/plugins.js`

```javascript
module.exports = ({ env }) => ({
  // ... other plugins
  
  // Redis cache plugin
  redis: {
    enabled: env.bool('REDIS_ENABLED', true),
    config: {
      connections: {
        default: {
          connector: require('@strapi/plugin-redis/lib/connectors/redis'),
          settings: {
            host: env('REDIS_HOST', 'localhost'),
            port: env.int('REDIS_PORT', 6379),
            password: env('REDIS_PASSWORD', ''),
            db: env.int('REDIS_DB', 0),
            retryStrategy: (times) => {
              const delay = Math.min(times * 50, 2000);
              return delay;
            },
          },
          state: 'connected',
        },
      },
      settings: {
        lazyConnect: env.bool('REDIS_LAZY_CONNECT', true),
      },
    },
  },
});
```

---

## AWS S3 Integration

### Step 1: Create AWS S3 Bucket

```bash
# Using AWS CLI
aws s3api create-bucket \
  --bucket insurewise-media \
  --region us-east-1 \
  --create-bucket-configuration LocationConstraint=us-east-1

# Enable versioning
aws s3api put-bucket-versioning \
  --bucket insurewise-media \
  --versioning-configuration Status=Enabled

# Block public access
aws s3api put-public-access-block \
  --bucket insurewise-media \
  --public-access-block-configuration \
  "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

### Step 2: Create IAM User for S3 Access

```bash
# Create IAM user
aws iam create-user --user-name strapi-s3-user

# Create access keys
aws iam create-access-key --user-name strapi-s3-user
# Save the AccessKeyId and SecretAccessKey

# Attach S3 policy
aws iam put-user-policy --user-name strapi-s3-user \
  --policy-name StratS3Policy \
  --policy-document file://s3-policy.json
```

**File**: `s3-policy.json`

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::insurewise-media",
        "arn:aws:s3:::insurewise-media/*"
      ]
    }
  ]
}
```

### Step 3: Configure Strapi Upload Plugin

**File**: `strapi-cms/config/plugins.js`

```javascript
module.exports = ({ env }) => ({
  upload: {
    enabled: true,
    config: {
      provider: 'aws-s3',
      providerOptions: {
        accessKeyId: env('AWS_ACCESS_KEY_ID'),
        secretAccessKey: env('AWS_SECRET_ACCESS_KEY'),
        region: env('AWS_REGION', 'us-east-1'),
        params: {
          Bucket: env('AWS_BUCKET', 'insurewise-media'),
        },
        cloudFront: {
          enabled: env.bool('CLOUDFRONT_ENABLED', true),
          distributionId: env('CLOUDFRONT_DISTRIBUTION_ID'),
        },
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
});
```

---

## SMTP Email Configuration

### Step 1: Choose Email Service

**Option A: SendGrid**
```bash
# Get API key from sendgrid.com
# Settings → API Keys → Create API Key

export SMTP_PROVIDER="sendgrid"
export SMTP_HOST="smtp.sendgrid.net"
export SMTP_PORT="587"
export SMTP_USERNAME="apikey"
export SMTP_PASSWORD="SG.xxxxx"
export SMTP_FROM="noreply@insurewise.in"
```

**Option B: AWS SES**
```bash
# Configure AWS SES
aws ses verify-email-identity --email-address noreply@insurewise.in

export SMTP_PROVIDER="aws-ses"
export SMTP_REGION="us-east-1"
export SMTP_FROM="noreply@insurewise.in"
```

**Option C: Gmail (Development Only)**
```bash
# Create App Password: myaccount.google.com/apppasswords

export SMTP_PROVIDER="gmail"
export SMTP_HOST="smtp.gmail.com"
export SMTP_PORT="587"
export SMTP_USERNAME="your-email@gmail.com"
export SMTP_PASSWORD="app-password"
export SMTP_FROM="your-email@gmail.com"
```

### Step 2: Configure Strapi Email Plugin

**File**: `strapi-cms/config/plugins.js`

```javascript
module.exports = ({ env }) => ({
  email: {
    enabled: true,
    config: {
      provider: env('SMTP_PROVIDER', 'sendgrid'),
      providerOptions: {
        // SendGrid
        apiKey: env('SENDGRID_API_KEY'),
        
        // Or SMTP
        host: env('SMTP_HOST'),
        port: env('SMTP_PORT'),
        secure: env.bool('SMTP_SECURE', true),
        username: env('SMTP_USERNAME'),
        password: env('SMTP_PASSWORD'),
        rejectUnauthorized: env.bool('SMTP_REJECT_UNAUTHORIZED', true),
      },
      settings: {
        defaultFrom: env('SMTP_FROM', 'noreply@insurewise.in'),
        defaultReplyTo: env('SMTP_REPLY_TO', 'support@insurewise.in'),
      },
    },
  },
});
```

### Step 3: Create Email Templates

**File**: `strapi-cms/config/email-templates/welcome.js`

```javascript
module.exports = {
  subject: 'Welcome to InsureWise',
  text: `
    Welcome to InsureWise!
    
    We're excited to help you find the right insurance solution.
    
    Login: https://insurewise.in/admin
    Support: support@insurewise.in
  `,
  html: `
    <h1>Welcome to InsureWise</h1>
    <p>We're excited to help you find the right insurance solution.</p>
    <p><a href="https://insurewise.in/admin">Login to Dashboard</a></p>
    <p>Support: support@insurewise.in</p>
  `,
};
```

---

## API Security & Tokens

### Step 1: Generate JWT Secret

```bash
# Generate strong JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Copy output and set as environment variable
export JWT_SECRET="your-generated-secret-here"
```

### Step 2: Configure Strapi JWT

**File**: `strapi-cms/config/server.js`

```javascript
module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: [env('APP_KEYS')],
  },
  webhooks: {
    enabled: true,
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', true),
  },
  jwt: {
    expiresIn: env('JWT_EXPIRES_IN', '7d'),
    secret: env('JWT_SECRET'),
  },
});
```

### Step 3: Create API Tokens

1. **Login to Strapi Admin**: `http://localhost:1337/admin`
2. **Settings → API Tokens**
3. **Create new API Token**:
   - Name: "Content API"
   - Description: "For frontend content access"
   - Token duration: 90 days
   - Full access to collections

Save token in `.env.local` for frontend:
```
NEXT_PUBLIC_STRAPI_TOKEN=your-generated-token
```

### Step 4: CORS Configuration

**File**: `strapi-cms/config/middlewares.js`

```javascript
module.exports = [
  'strapi::errors',
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      headers: '*',
      origin: [
        'http://localhost:3000',
        'http://localhost:3001',
        'https://insurewise.in',
        'https://www.insurewise.in',
        'https://admin.insurewise.in',
      ],
      credentials: true,
    },
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
```

---

## Environment Variables

### Create `.env` file in `strapi-cms/`

```bash
# Server
HOST=0.0.0.0
PORT=1337
APP_KEYS=secret-key-1,secret-key-2
JWT_SECRET=your-jwt-secret-here
JWT_EXPIRES_IN=7d
ADMIN_JWT_SECRET=your-admin-jwt-secret

# Database (PostgreSQL)
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=insurewise_db
DATABASE_USERNAME=insurewise_user
DATABASE_PASSWORD=secure_password
DATABASE_SSL=false
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10

# Redis Cache
REDIS_ENABLED=true
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis_password
REDIS_DB=0

# AWS S3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_BUCKET=insurewise-media
CLOUDFRONT_ENABLED=false

# Email (SendGrid)
SENDGRID_API_KEY=your-sendgrid-key
SMTP_FROM=noreply@insurewise.in
SMTP_REPLY_TO=support@insurewise.in

# Webhooks
WEBHOOKS_ENABLED=true
WEBHOOK_SECRET=your-webhook-secret

# Frontend URLs
ADMIN_URL=https://admin.insurewise.in
PUBLIC_URL=https://insurewise.in
NEXT_PUBLIC_STRAPI_URL=https://api.insurewise.in

# Logging
LOG_LEVEL=info
DEBUG=false
```

---

## Strapi Admin Setup

### Step 1: First Admin User

1. Visit: `http://localhost:1337/admin/auth/register`
2. Create admin account:
   - Email: admin@insurewise.in
   - Password: Strong password (16+ characters)
   - Confirm password
3. Complete setup

### Step 2: Role-Based Access Control (RBAC)

**Settings → Users & Permissions → Roles**

Create roles:
- **Admin** - Full access
- **Editor** - Content creation, publishing
- **Reviewer** - Can only view and comment
- **Analyst** - Dashboard access only

### Step 3: API Token Management

**Settings → API Tokens**

Create tokens:
```
Token 1: "Content API" (Frontend access)
Token 2: "Webhook API" (Backend webhooks)
Token 3: "Analytics API" (Dashboard queries)
```

### Step 4: Configure Content Permissions

**Settings → Users & Permissions → Permissions**

For each role, configure:
- Forbidden Words: Create, Read, Update, Delete
- Compliance Rules: Create, Read, Update, Delete
- Disclaimer Templates: Create, Read, Update, Delete
- IRDAI Guidelines: Create, Read, Update, Delete
- Blog Posts: Create, Read, Update, Delete, Publish

---

## Webhook Configuration

### File: `strapi-cms/config/webhooks.js`

```javascript
module.exports = [
  {
    name: 'Content Published',
    event: 'entry.publish',
    url: 'https://insurewise.in/api/webhooks/strapi',
    headers: {
      'Authorization': process.env.WEBHOOK_SECRET,
      'Content-Type': 'application/json',
    },
    isEnabled: true,
  },
  {
    name: 'Content Updated',
    event: 'entry.update',
    url: 'https://insurewise.in/api/webhooks/strapi',
    headers: {
      'Authorization': process.env.WEBHOOK_SECRET,
      'Content-Type': 'application/json',
    },
    isEnabled: true,
  },
  {
    name: 'Content Deleted',
    event: 'entry.delete',
    url: 'https://insurewise.in/api/webhooks/strapi',
    headers: {
      'Authorization': process.env.WEBHOOK_SECRET,
      'Content-Type': 'application/json',
    },
    isEnabled: true,
  },
];
```

---

## Testing & Verification

### Test Database Connection

```bash
# Test PostgreSQL
psql -h localhost -U insurewise_user -d insurewise_db -c "SELECT version();"

# Test Redis
redis-cli ping

# Test S3
aws s3 ls s3://insurewise-media/

# Test Email
npm run test:email

# Test API
curl -H "Authorization: Bearer $STRAPI_TOKEN" \
  http://localhost:1337/api/forbidden-words
```

### Verify Strapi Startup

```bash
cd strapi-cms
npm run develop

# Expected output:
# ✓ admin is running at http://localhost:1337/admin
# ✓ api is running at http://localhost:1337/api
# ✓ database connected
# ✓ redis connected
```

### Check Admin Dashboard

1. Visit: `http://localhost:1337/admin`
2. Verify collections populated with seed data
3. Test content creation
4. Check file upload to S3
5. Test email sending

---

## Performance Optimization

### Database Optimization

```sql
-- Create indexes
CREATE INDEX idx_forbidden_words_category 
  ON forbidden_words(category);

CREATE INDEX idx_compliance_rules_severity 
  ON compliance_rules(severity);

CREATE INDEX idx_disclaimers_language 
  ON disclaimer_templates(language);

-- Analyze performance
ANALYZE;
```

### Caching Strategy

```javascript
// In Strapi controllers
module.exports = {
  async find(ctx) {
    const cacheKey = 'forbidden-words-all';
    
    // Try cache first
    const cached = await strapi.redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
    
    // Query database
    const results = await strapi.db.query('forbidden-word').findMany();
    
    // Cache for 1 hour
    await strapi.redis.set(cacheKey, JSON.stringify(results), 'EX', 3600);
    
    return results;
  },
};
```

### Image Optimization

```javascript
// Configure image sizes
{
  name: 'sharp',
  enabled: true,
  config: {
    sizes: [
      {
        name: 'small',
        width: 400,
        height: 400,
      },
      {
        name: 'medium',
        width: 750,
        height: 750,
      },
      {
        name: 'large',
        width: 1200,
        height: 1200,
      },
    ],
  },
}
```

---

## Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
brew services list

# Verify credentials
psql -h localhost -U insurewise_user -d insurewise_db

# Check connection string format
# Expected: postgres://user:password@host:5432/database
```

### Redis Connection Issues

```bash
# Check Redis is running
redis-cli ping

# View Redis info
redis-cli info

# Check Redis memory
redis-cli info memory
```

### S3 Upload Issues

```bash
# Verify AWS credentials
aws sts get-caller-identity

# Check bucket permissions
aws s3api head-bucket --bucket insurewise-media

# Test upload
aws s3 cp test.txt s3://insurewise-media/test.txt
```

### Email Sending Issues

```bash
# Test SMTP connection
telnet smtp.sendgrid.net 587

# Check email logs
npm run logs:email

# Verify sender email
aws ses get-account-sending-enabled
```

---

## Next Steps

After configuration:

1. ✅ Seed database with test data
2. ✅ Verify all collections populated
3. ✅ Test content creation and publishing
4. ✅ Test file uploads to S3
5. ✅ Test email notifications
6. ✅ Configure webhook receiver
7. → Proceed to Webhook Integration Testing (Phase 3d)

---

**Status**: ✅ Configuration Guide Complete  
**Phase**: 3c - Strapi CMS Configuration  
**Next**: Phase 3d - Webhook Integration Testing

