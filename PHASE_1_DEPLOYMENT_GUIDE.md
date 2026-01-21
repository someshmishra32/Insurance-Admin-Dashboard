# Phase 1: Infrastructure Setup Guide - InsureWise CMS Platform

**Timeline**: Weeks 1-4 | **Cost**: ₹3-5K/month | **Status**: ✅ Configuration Complete

---

## 📋 Executive Summary

This phase establishes the production infrastructure for InsureWise's Headless CMS platform using Strapi (self-hosted) with PostgreSQL, S3 storage, Redis caching, and 2FA authentication.

**Key Deliverables**:
- ✅ Strapi CMS fully configured
- ✅ PostgreSQL database setup
- ✅ AWS S3 media storage configured
- ✅ Redis cache configuration
- ✅ 2FA authentication system implemented
- ✅ Production-ready environment setup

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    InsureWise Platform                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Frontend   │    │   Frontend   │    │   Frontend   │  │
│  │   (Next.js)  │    │ (Web/Mobile) │    │ (Analytics)  │  │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘  │
│         │                    │                    │           │
│         │  REST API         │  GraphQL           │           │
│         └────────┬──────────┴────────────────────┘           │
│                  │                                            │
│         ┌────────▼──────────────────────┐                    │
│         │    Strapi CMS (Node.js)       │                    │
│         │  ├─ Admin Panel               │                    │
│         │  ├─ Content API               │                    │
│         │  ├─ User Management           │                    │
│         │  └─ Webhooks                  │                    │
│         └─────┬────────────────┬────────┘                    │
│               │                │                              │
│         ┌─────▼──────┐   ┌─────▼──────┐                      │
│         │ PostgreSQL │   │   Redis    │                      │
│         │ Database   │   │   Cache    │                      │
│         └────────────┘   └────────────┘                      │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           AWS Services                                │   │
│  │  ├─ S3 (Media Storage)                               │   │
│  │  ├─ CloudFront (CDN)                                 │   │
│  │  ├─ RDS (Database Backups)                           │   │
│  │  └─ IAM (Access Control)                             │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 What's Included in Phase 1

### 1. **Strapi CMS Setup** ✅
- **Location**: `/home/somesh/Codework/strapi-cms/`
- **Node Version**: 18+
- **Package Manager**: npm/pnpm
- **Key Files**:
  - `config/database.js` - Database connections (PostgreSQL/SQLite)
  - `config/server.js` - Server configuration
  - `config/admin.js` - Admin panel settings
  - `config/plugins.js` - Plugin configurations (S3, Email, Redis, GraphQL)
  - `package.json` - Dependencies

### 2. **Database Configuration** ✅
- **Primary**: PostgreSQL (Production)
- **Fallback**: SQLite (Development)
- **Auto-Setup Script**: `scripts/setup-postgres.sh`
- **Extensions**: UUID, CITEXT
- **Connection Pooling**: Min 2, Max 10

### 3. **AWS S3 Configuration** ✅
- **Purpose**: Media file storage (images, brochures, documents)
- **Region**: ap-south-1 (Mumbai)
- **ACL**: Public Read (configurable)
- **Features**: Automatic image optimization, CDN delivery
- **Cost**: ~₹200-500/month

### 4. **Redis Cache** ✅
- **Purpose**: Session management, query caching, rate limiting
- **Host**: localhost:6379 (development)
- **Production**: AWS ElastiCache or DigitalOcean Redis
- **Cost**: ~₹1-2K/month

### 5. **2FA Authentication** ✅
- **Method**: Time-based One-Time Password (TOTP)
- **Authenticator Apps**: Google Authenticator, Microsoft Authenticator, Authy
- **Backup Codes**: 10 recovery codes per user
- **Features**:
  - `/api/2fa/setup` - Initiate 2FA
  - `/api/2fa/verify` - Verify TOTP token
  - `/api/2fa/disable` - Disable 2FA

---

## 🚀 Deployment Steps

### Step 1: Infrastructure Provisioning (Week 1)

#### 1.1 Choose Cloud Provider
**Recommended**: DigitalOcean (Simple, cost-effective, India support)

```bash
# DigitalOcean Pricing (Estimated)
- Droplet (2GB RAM, 1 vCPU): ₹2,500/month
- Managed PostgreSQL (1GB): ₹2,500/month
- Redis (256MB): ₹1,500/month
- S3-compatible Spaces: ₹500/month
- Total: ₹7,000/month

# OR AWS Pricing
- EC2 (t3.small): ₹2,000/month
- RDS PostgreSQL (db.t3.micro): ₹2,500/month
- ElastiCache Redis: ₹3,000/month
- S3: ₹500-1,000/month
- Total: ₹8-9K/month
```

#### 1.2 Create Infrastructure on DigitalOcean

```bash
# 1. Create App Platform Project
# 2. Configure Environment Variables
# 3. Set up Database (Managed PostgreSQL)
# 4. Set up Redis (Managed Redis)
# 5. Set up Object Storage (Spaces)
```

**Resources to Create**:
- [ ] VPC (Virtual Private Cloud)
- [ ] Droplet/App Platform for Strapi
- [ ] Managed PostgreSQL Instance
- [ ] Managed Redis Instance
- [ ] Object Storage Bucket (S3-compatible)
- [ ] Firewall Rules

### Step 2: Database Setup (Week 1)

#### 2.1 Execute PostgreSQL Setup

```bash
cd /home/somesh/Codework/strapi-cms
chmod +x scripts/setup-postgres.sh
./scripts/setup-postgres.sh

# Expected Output:
# ✅ PostgreSQL Setup Complete!
# Database: insurewise_cms
# User: insurewise_user
```

#### 2.2 Verify Connection

```bash
# Test connection
psql -h localhost -p 5432 -U insurewise_user -d insurewise_cms -c "SELECT version();"

# Should return PostgreSQL version information
```

#### 2.3 Environment Configuration

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with production values
nano .env.local

# Set these values:
DATABASE_CLIENT=postgres
DATABASE_HOST=your-postgres-host.com
DATABASE_PORT=5432
DATABASE_NAME=insurewise_cms
DATABASE_USERNAME=insurewise_user
DATABASE_PASSWORD=strong_password_here
```

### Step 3: AWS S3 Configuration (Week 1)

#### 3.1 Create S3 Bucket

```bash
# 1. Go to AWS S3 Console
# 2. Create bucket: insurewise-cms-media
# 3. Region: ap-south-1 (Mumbai)
# 4. Block all public access: OFF
# 5. Enable versioning: ON

# Bucket Policy (Allow public read):
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::insurewise-cms-media/*"
    }
  ]
}
```

#### 3.2 Create IAM User

```bash
# 1. Go to IAM → Users
# 2. Create user: strapi-cms-user
# 3. Create access keys
# 4. Attach policy: AmazonS3FullAccess

# Policy:
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::insurewise-cms-media/*",
        "arn:aws:s3:::insurewise-cms-media"
      ]
    }
  ]
}
```

#### 3.3 Update Environment

```bash
# In .env.local:
UPLOAD_PROVIDER=aws-s3
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=ap-south-1
AWS_BUCKET_NAME=insurewise-cms-media
AWS_ACL=public-read
```

### Step 4: Redis Cache Setup (Week 1)

#### 4.1 DigitalOcean Redis

```bash
# 1. Create Managed Redis Database
# 2. Select: Basic Plan, 256MB Memory
# 3. Region: Bangalore (Asia)
# 4. Connection string format:
#    redis://default:password@host:6379

# Update .env.local:
REDIS_HOST=your-redis-cluster.db.ondigitalocean.com
REDIS_PORT=25061
REDIS_PASSWORD=your_secure_password
REDIS_DB=0
```

#### 4.2 Local Development (SQLite + Redis)

```bash
# Install Redis locally for development
# macOS
brew install redis

# Ubuntu/Linux
sudo apt-get install redis-server

# Start Redis
redis-server

# Verify
redis-cli ping
# Should output: PONG
```

### Step 5: Security Configuration (Week 2)

#### 5.1 Generate Security Keys

```bash
# Generate strong keys for .env.local
# Run these commands to generate secure keys:

# APP_KEYS (generate 4 keys)
openssl rand -base64 32
openssl rand -base64 32
openssl rand -base64 32
openssl rand -base64 32

# API_TOKEN_SALT
openssl rand -base64 32

# ADMIN_JWT_SECRET
openssl rand -base64 32

# TRANSFER_TOKEN_SALT
openssl rand -base64 32

# Update .env.local with these values
```

#### 5.2 SSL/TLS Certificate

```bash
# For DigitalOcean App Platform:
# 1. Go to Settings
# 2. Add domain: cms.insurewise.in
# 3. Auto-generate SSL certificate
# 4. Point DNS to DigitalOcean nameservers

# DNS Configuration:
# Record Type: CNAME
# Name: cms
# Value: your-app.ondigitalocean.app
```

#### 5.3 Firewall Rules

```bash
# Configure firewall to allow:
- HTTP (80)
- HTTPS (443)
- PostgreSQL (5432) - from Droplet only
- Redis (6379) - from Droplet only

# Block:
- All other ports
- SSH access (restrict to specific IPs)
```

### Step 6: Strapi Installation & Setup (Week 2)

#### 6.1 Install Dependencies

```bash
cd /home/somesh/Codework/strapi-cms

# Install packages
pnpm install
# or
npm install

# Wait for installation (~2-3 minutes)
```

#### 6.2 Build Strapi

```bash
# Build admin panel
pnpm build
# or
npm run build

# Expected output:
# ✓ Build successful
# Admin panel compiled and ready
```

#### 6.3 Run Development Server

```bash
# Development mode
pnpm develop
# or
npm run develop

# Expected output:
# ⠋ Building Strapi admin panel...
# ✓ Admin panel compiled
# ✓ Server running at http://localhost:1337

# Open browser: http://localhost:1337/admin
```

#### 6.4 Create Super Admin User

```
1. Open http://localhost:1337/admin
2. Click "Let's Start"
3. Create Super Admin user:
   - Email: admin@insurewise.in
   - Password: Strong_Password_123!
4. Complete registration
5. Email verification (optional for local dev)
```

### Step 7: Content Models Setup (Week 3)

Create following content types in Strapi Admin:

#### 7.1 Blog Post Model

```
Fields:
- title (Text, Required)
- slug (Text, Required, Unique)
- excerpt (Text)
- content (Rich Text)
- author (Relation: Admin User)
- category (Enumeration: Health, Life, Comparison, Claims)
- tags (Component, Repeatable)
- featuredImage (Media)
- publishedAt (DateTime)
- status (Enumeration: Draft, Review, Approved, Published)
- seoTitle (Text)
- seoDescription (Text)
- compliance (Component):
  - disclaimer (Rich Text)
  - irdaiApproved (Boolean)
  - reviewedBy (Relation: Admin User)
```

#### 7.2 Insurance Company Model

```
Fields:
- name (Text, Required, Unique)
- isinCode (Text, Required)
- slug (Text, Unique)
- logo (Media)
- website (URL)
- establishedYear (Number)
- claimSettlementRatio (Decimal)
- avgApprovalTime (Text)
- hospitalNetwork (Number)
- rating (Decimal)
- description (Rich Text)
- products (Relation: Insurance Product)
- status (Enumeration: Active, Inactive)
- isVerified (Boolean)
```

#### 7.3 Insurance Product Model

```
Fields:
- name (Text, Required)
- type (Enumeration: Term, Health, ULIP, Endowment)
- company (Relation: Insurance Company)
- coverage (Decimal)
- minimumAge (Number)
- maximumAge (Number)
- premiumRange (Component):
  - minPremium (Decimal)
  - maxPremium (Decimal)
- features (Component, Repeatable)
- riders (Component, Repeatable)
- brochureUrl (URL)
- complianceNotes (Text)
```

#### 7.4 Lead Model

```
Fields:
- email (Email, Required)
- name (Text)
- phone (Text)
- insuranceInterest (Enumeration)
- source (Text)
- status (Enumeration: New, Contacted, Qualified, Converted)
- notes (Text)
- createdAt (DateTime, Auto)
- updatedAt (DateTime, Auto)
- assignedTo (Relation: Admin User)
```

### Step 8: Role-Based Access Control (Week 3)

#### 8.1 Create Roles in Strapi

```
Admin Panel > Settings > Roles

1. **Super Admin** (Existing)
   - All permissions

2. **Content Editor**
   - Create, Read, Update, Delete: Blog Posts
   - Create, Read, Update, Delete: Insurance Companies
   - Create, Read, Update, Delete: Insurance Products
   - Read: Leads
   - Cannot: Delete users, Edit roles

3. **Compliance Reviewer**
   - Read: All content
   - Update: Compliance fields only
   - Publish: Blog Posts (after review)
   - Cannot: Create/Delete content

4. **Lead Manager**
   - Read, Update: Leads
   - Create: Follow-up notes
   - Read: Blog Posts, Companies
   - Cannot: Edit content

5. **Viewer (Public)**
   - Read: Published Blog Posts
   - Read: Published Companies & Products
   - Cannot: Edit anything

6. **Guest**
   - Read: Public content only
   - Cannot: Access admin panel
```

#### 8.2 Create Test Users

```bash
# Create in Admin Panel > Users & Permissions > Users

1. Content Editor
   - Email: editor@insurewise.in
   - Password: TempPassword123!
   - Role: Content Editor

2. Compliance Reviewer
   - Email: reviewer@insurewise.in
   - Password: TempPassword123!
   - Role: Compliance Reviewer

3. Lead Manager
   - Email: leads@insurewise.in
   - Password: TempPassword123!
   - Role: Lead Manager
```

### Step 9: 2FA Setup for Admins (Week 3)

#### 9.1 Enable 2FA for Super Admin

```bash
# In Admin Panel:
1. Go to Profile Settings
2. Click "Enable Two-Factor Authentication"
3. Scan QR code with authenticator app:
   - Google Authenticator
   - Microsoft Authenticator
   - Authy
4. Enter verification code
5. Save backup codes in secure location
```

#### 9.2 Require 2FA for All Admins

```
Admin Panel > Settings > Authentication
- Enable: "Require 2FA for admin users"
- Apply: New admin accounts
- Grace period: 7 days for existing admins
```

### Step 10: Production Deployment (Week 4)

#### 10.1 Prepare Production Environment

```bash
# Set NODE_ENV to production
NODE_ENV=production

# Use strongest security keys
APP_KEYS=<generate_4_unique_keys>
API_TOKEN_SALT=<generate_secure_salt>
ADMIN_JWT_SECRET=<generate_secure_secret>
TRANSFER_TOKEN_SALT=<generate_secure_salt>

# Use production database
DATABASE_CLIENT=postgres
DATABASE_HOST=prod-postgres.yourcloud.com
DATABASE_PORT=5432
DATABASE_SSL=true

# Use production S3
UPLOAD_PROVIDER=aws-s3
AWS_ACCESS_KEY_ID=<prod_access_key>
AWS_SECRET_ACCESS_KEY=<prod_secret_key>

# Use production Redis
REDIS_HOST=prod-redis.yourcloud.com
REDIS_PORT=6379
REDIS_PASSWORD=<prod_password>
```

#### 10.2 Deploy to DigitalOcean

```bash
# 1. Create Docker image
docker build -t insurewise-cms:1.0.0 .

# 2. Push to DigitalOcean Container Registry
doctl registry create insurewise-cms
docker tag insurewise-cms:1.0.0 registry.digitalocean.com/insurewise-cms/cms:1.0.0
docker push registry.digitalocean.com/insurewise-cms/cms:1.0.0

# 3. Deploy on App Platform
# In DigitalOcean Console:
# - New App
# - Source: Container Registry
# - Image: insurewise-cms/cms:1.0.0
# - Environment: Production
# - Database: Managed PostgreSQL
# - Add Redis data component
# - Add environment variables
# - Deploy
```

#### 10.3 Database Migration

```bash
# Run migrations on production
pnpm strapi db:migrate
# or
npm run strapi db:migrate

# Seed initial data (optional)
pnpm seed
# or
npm run seed
```

#### 10.4 Backup Strategy

```bash
# Set up automated daily backups
- PostgreSQL: DigitalOcean managed backups (automatic)
- S3: Enable versioning + lifecycle policies
- Configuration: Git repository with encrypted secrets

# Backup schedule:
- Daily: Database snapshots
- Weekly: Full S3 sync to backup bucket
- Monthly: Export to cold storage
```

#### 10.5 Monitoring & Logging

```bash
# Enable monitoring
- PM2 Plus: Application monitoring
- DigitalOcean Monitoring: Infrastructure metrics
- Sentry: Error tracking
- Datadog: Log aggregation (optional)

# Set up alerts for:
- High CPU/Memory usage
- Database connection errors
- Failed API requests
- 2FA login failures
```

---

## 📊 Cost Breakdown (Monthly)

| Service | Tier | Cost | Notes |
|---------|------|------|-------|
| **Droplet/App Platform** | 2GB RAM | ₹2,500 | Strapi server |
| **PostgreSQL** | 1GB | ₹2,500 | Database |
| **Redis** | 256MB | ₹1,500 | Cache/Sessions |
| **S3/Spaces** | 250GB | ₹500 | Media storage |
| **SSL Certificate** | Auto-generated | ₹0 | Included |
| **Domain Registration** | .in domain | ₹600 | Annual (~₹50/month) |
| **Email Service** | SendGrid | ₹500-1000 | Transactional emails |
| ****TOTAL** | | **₹7,600-8,100** | ~₹8K/month |

---

## ✅ Verification Checklist

### Infrastructure
- [ ] DigitalOcean/AWS account created
- [ ] VPC configured
- [ ] Firewall rules applied
- [ ] SSL certificate installed
- [ ] Domain pointing to server

### Database
- [ ] PostgreSQL running
- [ ] Database created: `insurewise_cms`
- [ ] User created: `insurewise_user`
- [ ] Connection pooling configured
- [ ] Backup automated

### Storage
- [ ] S3 bucket created: `insurewise-cms-media`
- [ ] IAM user with S3 access
- [ ] Bucket policy configured
- [ ] CDN/CloudFront enabled
- [ ] CORS configured

### Cache
- [ ] Redis running
- [ ] Connection tested
- [ ] Persistence enabled
- [ ] Password secured

### Strapi CMS
- [ ] Strapi installed
- [ ] Admin panel accessible
- [ ] Super Admin created
- [ ] Database connected
- [ ] Media storage working
- [ ] S3 upload tested

### Security
- [ ] Security keys generated
- [ ] Environment variables secured
- [ ] 2FA enabled for Super Admin
- [ ] HTTPS enforced
- [ ] Rate limiting configured
- [ ] CORS properly configured

### Testing
- [ ] Local development working
- [ ] Production build successful
- [ ] Database migrations passing
- [ ] API endpoints responding
- [ ] File uploads working
- [ ] 2FA working

---

## 🔗 Next Phase

**Phase 2: Content Models & Integration** (Weeks 5-8)
- Create all content models
- Connect Next.js frontend to Strapi API
- Build blog management system
- Set up lead capture integration
- Implement editorial workflow

---

## 📞 Support & Resources

### Documentation
- [Strapi Documentation](https://docs.strapi.io)
- [PostgreSQL Manual](https://www.postgresql.org/docs/)
- [AWS S3 Guide](https://docs.aws.amazon.com/s3/)
- [Redis Documentation](https://redis.io/docs/)

### Useful Commands

```bash
# Strapi
pnpm develop          # Dev server
pnpm build           # Production build
pnpm start           # Production start
pnpm strapi info     # System info

# PostgreSQL
psql -l              # List databases
\dt                  # List tables
\du                  # List users

# Redis
redis-cli            # Redis CLI
redis-cli ping       # Test connection
```

### Emergency Contacts
- DigitalOcean Support: https://www.digitalocean.com/support
- AWS Support: https://console.aws.amazon.com/support
- Strapi Community: https://discord.gg/strapi

---

**Version**: 1.0 | **Last Updated**: December 31, 2025 | **Status**: ✅ Ready for Implementation
