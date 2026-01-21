# Strapi CMS Configuration Quick Start

**Status**: Configuration Ready  
**Date**: January 3, 2026  
**Estimated Setup Time**: 1-2 hours

---

## ⚡ Quick Setup (15 minutes)

### For Development (Local)

```bash
# 1. Copy environment template
cp .env.example .env

# 2. Update basic settings
cat > .env << EOF
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=insurewise_db
DATABASE_USERNAME=insurewise_user
DATABASE_PASSWORD=dev_password
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
SMTP_FROM=noreply@insurewise.in
EOF

# 3. Start Strapi with SQLite (for quick testing)
npm run develop

# Admin will be at: http://localhost:1337/admin
```

### For Production (AWS)

```bash
# 1. Set environment variables
export DATABASE_HOST="insurewise-db.xxxxx.us-east-1.rds.amazonaws.com"
export DATABASE_PORT="5432"
export DATABASE_NAME="insurewise_db"
export DATABASE_USERNAME="insurewise_user"
export DATABASE_PASSWORD="$(aws secretsmanager get-secret-value --secret-id insurewise/db --query SecretString --output text | jq -r '.password')"
export REDIS_HOST="insurewise.xxxxx.ng.0001.use1.cache.amazonaws.com"
export REDIS_PORT="6379"
export AWS_BUCKET="insurewise-media"
export JWT_SECRET="$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"

# 2. Install dependencies
npm install

# 3. Build for production
npm run build

# 4. Start production server
npm start
```

---

## 📋 Configuration Checklist

### Database
- [ ] PostgreSQL installed and running
- [ ] Database created: `insurewise_db`
- [ ] Database user created: `insurewise_user`
- [ ] Connection string verified
- [ ] `.env` updated with credentials

### Cache
- [ ] Redis installed and running
- [ ] Redis password set (if required)
- [ ] Connection test: `redis-cli ping`
- [ ] `.env` updated with Redis host/port

### Storage
- [ ] AWS S3 bucket created: `insurewise-media`
- [ ] IAM user created with S3 access
- [ ] Access keys saved securely
- [ ] `.env` updated with AWS credentials

### Email
- [ ] Email service account created (SendGrid/SES/SMTP)
- [ ] API key or credentials saved
- [ ] Sender email verified
- [ ] `.env` updated with email config

### API Security
- [ ] JWT secret generated and saved
- [ ] Admin JWT secret generated and saved
- [ ] API tokens created in admin panel
- [ ] Tokens saved in frontend `.env.local`

### Strapi Admin
- [ ] Strapi running at `http://localhost:1337`
- [ ] Admin user created
- [ ] RBAC roles configured
- [ ] Content permissions set
- [ ] API tokens generated

---

## 🔗 Configuration Files

### Main Config Files

| File | Purpose | Status |
|------|---------|--------|
| `.env` | Environment variables | ✓ Template provided |
| `config/database.js` | PostgreSQL settings | ✓ Ready to use |
| `config/server.js` | Server & JWT settings | ✓ Ready to use |
| `config/plugins.js` | Redis, S3, Email plugins | ✓ Ready to use |
| `config/middlewares.js` | CORS, security headers | ✓ Ready to use |

### Create These Files

```bash
# Copy the configuration to your strapi-cms directory
# See STRAPI_CONFIGURATION_GUIDE.md for detailed content
```

---

## 🚀 Start Strapi

### Development Mode

```bash
cd /home/somesh/Codework/strapi-cms
npm install
npm run develop
```

**Expected Output**:
```
✓ admin is running at http://localhost:1337/admin
✓ api is running at http://localhost:1337/api
✓ database connected
✓ redis connected
```

### Production Mode

```bash
npm run build
npm start
```

---

## ✅ Verify Configuration

### 1. Admin Panel
```bash
curl -I http://localhost:1337/admin
# Expected: 200 OK
```

### 2. API Health
```bash
curl http://localhost:1337/api/admin/information
# Expected: Returns server info
```

### 3. Database Connection
```bash
curl -H "Authorization: Bearer $STRAPI_TOKEN" \
  http://localhost:1337/api/forbidden-words
# Expected: Returns list of forbidden words
```

### 4. Redis Cache
```bash
redis-cli ping
# Expected: PONG
```

### 5. S3 Upload
```bash
aws s3 ls s3://insurewise-media/
# Expected: List of files or empty bucket
```

---

## 🔐 Security Best Practices

1. **Generate Strong Keys**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Use Secrets Manager**
   - AWS Secrets Manager for AWS deployment
   - Azure Key Vault for Azure deployment
   - Environment variables in CI/CD

3. **Rotate Credentials**
   - JWT secrets: Every 3 months
   - API tokens: Every 6 months
   - Database passwords: Every 3 months
   - AWS credentials: Every 6 months

4. **Secure `.env` File**
   - Add to `.gitignore`
   - Never commit to version control
   - Use secrets manager for production

5. **Enable HTTPS**
   - All production URLs should use HTTPS
   - Configure SSL certificates
   - Enable HSTS headers

---

## 📞 Support

### Configuration Guides
- Full Guide: [STRAPI_CONFIGURATION_GUIDE.md](STRAPI_CONFIGURATION_GUIDE.md)
- Database Setup: See "PostgreSQL Configuration" section
- Redis Setup: See "Redis Setup" section
- S3 Setup: See "AWS S3 Integration" section
- Email Setup: See "SMTP Email Configuration" section

### Troubleshooting
- Database issues: Check PostgreSQL is running
- Redis issues: Check Redis is running and password is correct
- S3 issues: Verify AWS credentials and bucket permissions
- Email issues: Check SMTP credentials and sender email

### Resources
- Strapi Docs: https://docs.strapi.io/
- PostgreSQL Docs: https://www.postgresql.org/docs/
- Redis Docs: https://redis.io/docs/
- AWS S3 Docs: https://docs.aws.amazon.com/s3/

---

## 📊 What Gets Configured

After completing this phase:

✅ **Database**: PostgreSQL with 145+ seed records  
✅ **Cache**: Redis for performance optimization  
✅ **Storage**: AWS S3 for media files  
✅ **Email**: SendGrid/SES for notifications  
✅ **API**: Secured with JWT tokens  
✅ **Admin**: Full RBAC setup  
✅ **Webhooks**: Ready for real-time sync  

---

## 🔄 Next Steps

1. **Configure Services** (This phase)
   - Set up PostgreSQL
   - Configure Redis
   - Integrate AWS S3
   - Set up SMTP email

2. **Seed Database** (Already complete!)
   - Run `node scripts/seed-all.js`
   - Verify 145+ records created

3. **Test Configuration** (Next)
   - Verify all connections
   - Test content creation
   - Test file uploads
   - Test email notifications

4. **Webhook Integration** (Phase 3d)
   - Configure webhook endpoints
   - Test real-time sync
   - Verify ISR revalidation

5. **Production Deployment** (Phase 4)
   - Deploy to staging
   - Run final tests
   - Deploy to production

---

**Status**: ✅ Configuration Guide Ready  
**Phase**: 3c - Strapi CMS Configuration  
**Next**: Phase 3d - Webhook Integration Testing

