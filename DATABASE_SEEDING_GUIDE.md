# 📊 Strapi CMS Database Seeding Guide

**Version**: 1.0  
**Last Updated**: January 3, 2026  
**Status**: Production Ready

## 📋 Table of Contents

- [Overview](#overview)
- [Seed Data Categories](#seed-data-categories)
- [Installation & Setup](#installation--setup)
- [Seeding Methods](#seeding-methods)
- [Detailed Seed Data](#detailed-seed-data)
- [Verification & Validation](#verification--validation)
- [Troubleshooting](#troubleshooting)
- [Maintenance](#maintenance)

---

## Overview

This guide provides comprehensive instructions for populating the Strapi CMS database with compliance-related test data, including forbidden words, compliance rules, disclaimer templates, and IRDAI guidelines.

### What Gets Seeded?

- **100+ Forbidden Words** - Multi-language terms with auto-fix suggestions
- **20+ Compliance Rules** - IRDAI, DPDP, and consumer protection rules
- **15+ Disclaimer Templates** - Pre-approved disclaimers in 4 languages
- **10+ IRDAI Guidelines** - Regulatory requirements with compliance checklists

### Why Seed Data?

1. **Testing** - Test compliance engine with realistic data
2. **Development** - Quick setup for local development
3. **Training** - Demonstrate platform capabilities
4. **Production** - Initialize production database with vetted data

---

## Seed Data Categories

### 1. Forbidden Words (100+ terms)

**File**: `scripts/seed-forbidden-words.js`  
**Records**: 100+ terms  
**Languages**: English, Hindi, Gujarati, Marathi

#### Categories:
- **Financial Misleading** (8 terms) - "guaranteed returns", "risk-free", etc.
- **Medical Misleading** (4 terms) - "cure", "miracle treatment", etc.
- **Regulatory Violations** (4 terms) - "SEBI approved", "RBI approved", etc.
- **Unethical Claims** (6 terms) - "make easy money", "get rich quick", etc.
- **Comparative Claims** (3 terms) - "better than", "best insurance", etc.
- **Multi-Language** (70+ terms) - Hindi, Gujarati, Marathi equivalents

#### Data Structure:
```javascript
{
  word: "guaranteed returns",           // Forbidden word/phrase
  category: "Financial",                // Category
  severity: "high",                     // high/medium/low
  replacement: "potential returns",     // Suggested replacement
  regex_pattern: "\\bguaranteed\\s+returns\\b",
  description: "Insurance doesn't guarantee returns",
  language: "en"                        // Language code
}
```

### 2. Compliance Rules (20+ rules)

**File**: `scripts/seed-compliance-rules.js`  
**Records**: 20+ rules  
**Types**: Mandatory, Advisory, Validation

#### Categories:
- **IRDAI Mandatory** (5 rules) - Disclaimer, registration, waiting period
- **DPDP (Data Protection)** (3 rules) - Consent, privacy, transparency
- **Consumer Protection** (3 rules) - Right to reject, complaint, fairness
- **Content Quality** (2 rules) - Medical qualification, financial advice
- **Data Accuracy** (2 rules) - Age relevance, premium verification
- **Language Specific** (3 rules) - Hindi, Gujarati, Marathi terminology
- **Special Cases** (2 rules) - Tax benefits, maturity benefits

#### Data Structure:
```javascript
{
  title: "IRDAI Disclaimer Requirement",
  description: "Every insurance content must include IRDAI disclaimer...",
  category: "IRDAI",
  severity: "critical",                 // critical/high/medium/low
  rule_type: "mandatory_disclaimer",
  regex_pattern: "IRDAI",
  required_content: "Insurance Regulatory and Development Authority",
  auto_fix: true,
  fixed_text: "This insurance is regulated by IRDAI...",
  enabled: true
}
```

### 3. Disclaimer Templates (15+ templates)

**File**: `scripts/seed-disclaimers.js`  
**Records**: 15+ templates  
**Languages**: 4 (English, Hindi, Gujarati, Marathi)

#### Categories:
- **Regulatory** (2 templates) - IRDAI authority, claim settlement rate
- **Policy Terms** (3 templates) - Waiting period, coverage period, exclusions
- **Financial** (1 template) - Not financial advice
- **Medical** (1 template) - Medical information disclaimer
- **Legal** (1 template) - Data protection (DPDP)
- **Comparative** (1 template) - Comparison validity
- **Other** (5 templates) - Age relevance, premium accuracy, etc.

#### Data Structure:
```javascript
{
  title: "IRDAI Authority Disclaimer",
  category: "Regulatory",
  severity: "critical",
  applicable_to: ["all"],
  content: {
    en: "This insurance is regulated by...",
    hi: "यह बीमा भारतीय बीमा नियामक...",
    gu: "આ વીમો ભારતીય વીમા...",
    mr: "हे विमा भारतीय विमा..."
  },
  version: "1.0",
  approved: true,
  approved_by: "Compliance Team"
}
```

### 4. IRDAI Guidelines (10+ guidelines)

**File**: `scripts/seed-irdai-guidelines.js`  
**Records**: 10+ guidelines  
**Types**: Mandatory, Recommended, Informational

#### Categories:
- **Technology** (1) - Digital transactions, encryption, authentication
- **Marketing** (1) - Comparative advertising, factual claims
- **Transparency** (1) - Disclosure requirements, plain language
- **Claims** (1) - Claim processing timeline, documentation
- **Health Insurance** (1) - Sum insured, waiting period, network
- **Consumer Education** (1) - Educational content, accuracy
- **Grievance Handling** (1) - Redressal mechanism, timeline
- **Data Privacy** (1) - DPDP compliance, consent, security
- **Underwriting** (1) - Transparency, fairness, discrimination
- **Policy Issuance** (1) - Document issuance, illustration

#### Data Structure:
```javascript
{
  title: "IRDAI Guidelines on Digital Transactions",
  guideline_number: "IRDAI/Circular No. 004/2023",
  category: "Technology",
  version: "2.0",
  effective_date: "2023-04-01",
  applicable_to: ["online_sales", "digital_marketing"],
  key_requirements: [
    "End-to-end encryption for digital transactions",
    "Multi-factor authentication for user accounts",
    // ... more requirements
  ],
  compliance_checklist: {
    encryption: {
      required: true,
      status: "Mandatory",
      description: "All data in transit must be encrypted..."
    },
    // ... more checklist items
  },
  penalties_for_violation: "Fine up to ₹10 lakhs...",
  resources: ["https://www.irdai.gov.in/", "..."]
}
```

---

## Installation & Setup

### Prerequisites

1. **Strapi CMS Running**
   ```bash
   cd /home/somesh/Codework/strapi-cms
   npm install
   npm run develop
   ```

2. **API Token Generated**
   - Login to Strapi admin: http://localhost:1337/admin
   - Settings → API Tokens → Create new token
   - Copy token value

3. **Environment Variables**
   ```bash
   # In strapi-cms/.env
   STRAPI_API_URL=http://localhost:1337
   STRAPI_TOKEN=your-generated-token-here
   ```

### Verify Installation

```bash
# Test Strapi connection
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:1337/api/compliance-rules
```

---

## Seeding Methods

### Method 1: Automated Master Script (Recommended)

**Benefits**: One command, dependency management, error handling

```bash
cd /home/somesh/Codework/strapi-cms

# Preview what will be seeded (dry run)
node scripts/seed-all.js --dry-run

# Actually seed the data
node scripts/seed-all.js

# Clear existing data before seeding
node scripts/seed-all.js --clear

# Combine options
node scripts/seed-all.js --clear --dry-run
```

### Method 2: Individual Seed Scripts

**Benefits**: More control, seed specific data types

```bash
# Seed forbidden words
node scripts/seed-forbidden-words.js

# Seed compliance rules
node scripts/seed-compliance-rules.js

# Seed disclaimer templates
node scripts/seed-disclaimers.js

# Seed IRDAI guidelines
node scripts/seed-irdai-guidelines.js
```

### Method 3: Manual API Import

**Benefits**: Fine-grained control, useful for selective imports

```bash
# Generate seed data
const { seedForbiddenWords } = require('./scripts/seed-forbidden-words');
const words = await seedForbiddenWords();

// Make API requests
curl -X POST http://localhost:1337/api/forbidden-words \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data": {word: "...", category: "...", ...}}'
```

### Method 4: Strapi Admin Panel

**Benefits**: Visual interface, easy verification

1. Navigate to Strapi Admin: http://localhost:1337/admin
2. Go to Content Manager → Forbidden Words
3. Click "Create new entry"
4. Fill in fields manually
5. Publish when ready

---

## Detailed Seed Data

### Forbidden Words Details

#### Financial Category (Most Common)
| Word | Replacement | Severity | Languages |
|------|-------------|----------|-----------|
| guaranteed returns | potential returns | High | 4 |
| risk-free | lower-risk | High | 4 |
| 100% guaranteed | subject to terms | High | 4 |
| zero risk | minimal risk | High | 4 |
| guaranteed profit | potential profit | High | 4 |

#### Medical Category
| Word | Replacement | Severity | Languages |
|------|-------------|----------|-----------|
| cure | manage/treat | High | 4 |
| miracle treatment | approved treatment | High | 4 |
| proven to cure | covers treatment | High | 4 |
| 100% effective | clinically tested | High | 4 |

#### Regulatory Category
| Word | Replacement | Severity | Languages |
|------|-------------|----------|-----------|
| SEBI approved | registered w/ authorities | High | 1 (EN) |
| government guaranteed | insurer is registered | High | 1 (EN) |
| RBI approved | IRDAI registered | Medium | 1 (EN) |
| without medical check | subject to underwriting | High | 1 (EN) |

### Compliance Rules Details

#### IRDAI Rules (5)
1. **IRDAI Disclaimer** - Auto-fix enabled
2. **Registration Number** - Data requirement
3. **Waiting Period** - Mandatory disclosure
4. **Claim Settlement Ratio** - Data accuracy
5. **Exclusions** - Mandatory disclosure

#### DPDP Rules (3)
1. **Consent Language** - Auto-fix enabled
2. **Privacy Policy Link** - Link requirement
3. **Data Processing** - Transparency requirement

#### Consumer Protection Rules (3)
1. **Right to Reject** - Auto-fix enabled
2. **Complaint Mechanism** - Contact requirement
3. **Comparison Fairness** - Comparative claims

### Disclaimer Templates Details

**Template 1: IRDAI Authority**
- Status: Critical
- Version: 1.0
- Languages: 4
- Auto-inject: No
- Use case: Every page

**Template 2: Not Financial Advice**
- Status: High
- Version: 1.0
- Languages: 4
- Auto-inject: Yes
- Use case: Financial content

**Template 3: Medical Information**
- Status: High
- Version: 1.0
- Languages: 4
- Auto-inject: Yes
- Use case: Health content

### IRDAI Guidelines Details

**Guideline 1: Digital Transactions**
- Number: IRDAI/Circular No. 004/2023
- Effective: 2023-04-01
- Key Requirements: 6
- Compliance Items: 4
- Penalties: ₹10 lakhs

**Guideline 2: Health Insurance**
- Number: IRDAI/Health/Guidelines No. 2021
- Effective: 2021-06-01
- Key Requirements: 7
- Compliance Items: 4
- Penalties: ₹25 lakhs

---

## Verification & Validation

### Post-Seeding Checklist

```bash
# 1. Verify Strapi is running
curl http://localhost:1337/admin

# 2. Check token validity
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:1337/api/forbiddenwords

# 3. Count records in each collection
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:1337/api/forbidden-words?pagination[limit]=1" \
  | jq '.meta.pagination.total'

# 4. Verify data structure
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:1337/api/forbidden-words?pagination[limit]=1" \
  | jq '.data[0]'
```

### Expected Record Counts

After successful seeding:
- Forbidden Words: 100+
- Compliance Rules: 20+
- Disclaimer Templates: 15+
- IRDAI Guidelines: 10+
- **Total**: 145+ records

### Data Validation Rules

✅ **Valid**:
- Word contains text and valid regex
- Rule has title, category, severity
- Disclaimer has content in all 4 languages
- Guideline has title, number, effective date

❌ **Invalid**:
- Missing required fields
- Empty content
- Invalid language codes
- Duplicate entries

### Admin Panel Verification

1. Login to http://localhost:1337/admin
2. Check each content type:
   - Content Manager → Forbidden Words (count: 100+)
   - Content Manager → Compliance Rules (count: 20+)
   - Content Manager → Disclaimer Templates (count: 15+)
   - Content Manager → IRDAI Guidelines (count: 10+)
3. Verify language coverage in samples
4. Test search/filtering functionality

---

## Troubleshooting

### Issue: "Invalid API Token"

**Solution**:
```bash
# Generate new token in Strapi admin
# Update .env file
export STRAPI_TOKEN="new-token-here"

# Test connection
curl -H "Authorization: Bearer $STRAPI_TOKEN" \
  http://localhost:1337/api/forbidden-words
```

### Issue: "Collection not found" Error

**Solution**:
```bash
# Verify content models exist in Strapi
# Expected models:
# - Forbidden Word (api::forbidden-word)
# - Compliance Rule (api::compliance-rule)
# - Disclaimer Template (api::disclaimer-template)
# - IRDAI Guideline (api::irdai-guideline)

# If missing, create via Strapi admin or run:
npm run build-models
```

### Issue: Partial Data Seeded

**Solution**:
```bash
# Check logs for specific errors
node scripts/seed-all.js 2>&1 | tee seed.log

# Identify failed records
grep "❌ Failed" seed.log

# Reseed failed records manually
node scripts/seed-[type].js

# Or clear and restart
node scripts/seed-all.js --clear
```

### Issue: Duplicate Entries After Multiple Runs

**Solution**:
```bash
# Clear all data before reseeding
node scripts/seed-all.js --clear

# Or manually delete duplicates in admin panel
# Content Manager → Select duplicate → Delete
```

### Issue: Language Not Showing Correctly

**Solution**:
```bash
# Verify locale configuration in Strapi
# Settings → Internationalization

# Check seed data has correct language codes:
# en (English)
# hi (Hindi)
# gu (Gujarati)
# mr (Marathi)

# Update seed data if needed
vim scripts/seed-disclaimers.js
```

---

## Maintenance

### Regular Maintenance Tasks

#### Weekly
- Review new forbidden words and add to database
- Monitor compliance rule effectiveness
- Check for regulatory updates

#### Monthly
- Update IRDAI guidelines with new circulars
- Review and update disclaimer templates
- Validate data accuracy across all collections

#### Quarterly
- Backup database
- Archive old versions of guidelines
- Generate compliance reports

### Update Procedures

#### Adding New Forbidden Words

```javascript
// In scripts/seed-forbidden-words.js
const newWords = [
  {
    word: "new misleading phrase",
    category: "Financial",
    severity: "high",
    replacement: "correct phrase",
    regex_pattern: "\\bnew\\s+misleading\\s+phrase\\b",
    description: "Reason for prohibition",
    language: "en"
  }
];
```

#### Updating Compliance Rules

```javascript
// In scripts/seed-compliance-rules.js
const updatedRules = [
  {
    title: "Updated Rule Title",
    description: "Updated description...",
    version: "2.0",  // Increment version
    enabled: true,
    // ... other fields
  }
];
```

#### Adding IRDAI Guideline Versions

```javascript
// Keep old versions, add new version entry
{
  title: "Guideline Title",
  guideline_number: "IRDAI/Guidelines No. 001/2024",  // New number
  version: "4.0",  // New version
  effective_date: "2024-01-01",  // New date
  // ... rest of fields
}
```

### Backup & Recovery

#### Backup Database
```bash
# Export all data
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:1337/api/forbidden-words \
  > backup-forbidden-words.json

# Or use Strapi plugin for automated backups
```

#### Restore from Backup
```bash
# Clear current data
node scripts/seed-all.js --clear

# Restore from backup
node scripts/seed-all.js

# Verify restoration
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:1337/api/forbidden-words | jq '.meta.pagination.total'
```

---

## Best Practices

1. **Always use --dry-run first** to preview before seeding
2. **Backup data** before clearing and reseeding
3. **Update documentation** when adding new categories
4. **Version control** all seed script changes
5. **Test in development** before production seeding
6. **Monitor logs** for errors and failures
7. **Keep guidelines current** with IRDAI updates
8. **Review data quarterly** for accuracy and relevance

---

## Performance Notes

### Seeding Performance

- **Typical seeding time**: 5-10 minutes for all 145+ records
- **API response time**: < 500ms per record
- **Database size increase**: ~2MB for all seed data

### Optimization Tips

- Use `--dry-run` to check before actual seeding
- Seed during off-peak hours in production
- Run database optimization after seeding:
  ```bash
  npm run strapi -- admin vacuumdb
  ```

---

## Support & Resources

- **Strapi Docs**: https://docs.strapi.io/
- **IRDAI Website**: https://www.irdai.gov.in/
- **Digital Personal Data Protection Act**: https://dpdpboard.gov.in/
- **Script Issues**: Check logs in `seed.log`
- **Database Issues**: Check Strapi logs in `./logs/`

---

**Last Updated**: January 3, 2026  
**Version**: 1.0  
**Status**: Production Ready ✅

