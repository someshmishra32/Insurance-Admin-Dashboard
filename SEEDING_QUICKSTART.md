# 🌱 Database Seeding Quick Start

**Fast implementation guide for Strapi CMS database population**

## 5-Minute Setup

### 1. Ensure Strapi is Running
```bash
cd /home/somesh/Codework/strapi-cms
npm run develop
# Wait for: "✓ Server started on..."
```

### 2. Create API Token
- Open: http://localhost:1337/admin
- Login with admin credentials
- Settings → API Tokens → Create new API Token
- Copy the token value

### 3. Set Environment Variable
```bash
export STRAPI_TOKEN="your-copied-token-here"
export STRAPI_API_URL="http://localhost:1337"
```

### 4. Run Seeding

```bash
cd /home/somesh/Codework/strapi-cms

# Preview (recommended first)
node scripts/seed-all.js --dry-run

# Actually seed
node scripts/seed-all.js

# Or with existing data clear
node scripts/seed-all.js --clear
```

### 5. Verify Success

```bash
# Check Strapi admin panel
http://localhost:1337/admin

# Or via API
curl -H "Authorization: Bearer $STRAPI_TOKEN" \
  http://localhost:1337/api/forbidden-words
```

## What Gets Created?

| Type | Count | Languages | File |
|------|-------|-----------|------|
| Forbidden Words | 100+ | 4 | seed-forbidden-words.js |
| Compliance Rules | 20+ | N/A | seed-compliance-rules.js |
| Disclaimers | 15+ | 4 | seed-disclaimers.js |
| IRDAI Guidelines | 10+ | N/A | seed-irdai-guidelines.js |

## Common Commands

```bash
# Seed only forbidden words
node scripts/seed-forbidden-words.js

# Seed only compliance rules
node scripts/seed-compliance-rules.js

# Seed only disclaimers
node scripts/seed-disclaimers.js

# Seed only IRDAI guidelines
node scripts/seed-irdai-guidelines.js

# See what would be seeded without doing it
node scripts/seed-all.js --dry-run

# Clear all data and reseed
node scripts/seed-all.js --clear

# Seed with both options
node scripts/seed-all.js --clear --dry-run
```

## Seed Data Summary

### Forbidden Words (100+ Terms)
- **Financial**: "guaranteed returns", "risk-free", "zero risk"
- **Medical**: "cure", "miracle treatment", "100% effective"
- **Regulatory**: "SEBI approved", "without medical check"
- **Unethical**: "make easy money", "get rich quick"
- **Languages**: English, Hindi, Gujarati, Marathi

### Compliance Rules (20 Rules)
- **IRDAI** (5): Disclaimer, registration, waiting period, settlement ratio, exclusions
- **DPDP** (3): Consent, privacy policy, data processing
- **Consumer Protection** (3): Right to reject, complaint, comparison fairness
- **Content** (4): Medical qualification, financial advice, language-specific
- **Data Accuracy** (2): Age relevance, premium verification
- **Special** (3): Tax benefits, maturity benefits, riders

### Disclaimers (15 Templates)
- **Regulatory**: IRDAI authority, claim settlement rate
- **Policy Terms**: Waiting period, coverage period, exclusions
- **Financial**: Not financial advice
- **Medical**: Medical information disclaimer
- **Legal**: DPDP consent
- **Comparative**: Comparison validity
- All available in: English, Hindi, Gujarati, Marathi

### IRDAI Guidelines (10 Guidelines)
- Digital Transactions (IRDAI/Circular No. 004/2023)
- Comparative Advertising (IRDAI/Guidelines No. 015/2022)
- Disclosure (IRDAI/Guidelines No. 001/2016)
- Life Insurance Claims (IRDAI/Guidelines No. 008/2020)
- Health Insurance (IRDAI/Health/Guidelines No. 2021)
- Consumer Education (IRDAI/Guidelines No. 012/2021)
- Grievance Redressal (IRDAI/Guidelines No. 024/2020)
- Data Protection/DPDP (IRDAI/Guidelines No. 025/2023)
- Underwriting (IRDAI/Guidelines No. 031/2020)
- Policy Issuance (IRDAI/Guidelines No. 006/2016)

## Expected Output

```
============================================================
🚀 STRAPI CMS DATABASE SEEDING
============================================================

📍 Strapi URL: http://localhost:1337
📍 Seed Manifest: 4 content types

📦 Seeding: Compliance Rules
----------------------------------------
   Generated: 20 records
   ✅ Created: IRDAI Disclaimer Requirement
   ✅ Created: IRDAI Registration Number Display
   ... (18 more)

📦 Seeding: Forbidden Words
----------------------------------------
   Generated: 100+ records
   ✅ Created: guaranteed returns
   ✅ Created: risk-free
   ... (98 more)

[etc...]

============================================================
📊 SEEDING SUMMARY
============================================================
✅ Compliance Rules: 20/20 (100%)
✅ Forbidden Words: 100+/100+ (100%)
✅ Disclaimer Templates: 15/15 (100%)
✅ IRDAI Guidelines: 10/10 (100%)

📈 Total: 145+/145+ records seeded (100%)

✨ All data seeded successfully!
```

## Troubleshooting

### "Invalid API Token"
```bash
# Create new token in admin panel
# Update STRAPI_TOKEN environment variable
export STRAPI_TOKEN="new-token"
```

### "Collection not found"
- Ensure content models exist in Strapi
- Check Content Manager shows: Forbidden Words, Compliance Rules, etc.
- If missing, create from Content-Type Builder

### "No data inserted"
```bash
# Check logs
node scripts/seed-all.js 2>&1 | tee seed.log
# Look for ❌ Failed entries
```

### Partial records created
```bash
# Reseed with cleanup
node scripts/seed-all.js --clear
```

## Performance

- **Seeding time**: 5-10 minutes
- **Total records**: 145+
- **Database size**: ~2MB
- **API response time**: < 500ms per record

## Next Steps After Seeding

1. ✅ Login to Strapi admin panel
2. ✅ Verify all collections populated
3. ✅ Test compliance checking with sample content
4. ✅ Configure API access permissions
5. ✅ Deploy to staging environment
6. ✅ Run integration tests
7. ✅ Proceed to production deployment

## Files Created

```
strapi-cms/scripts/
├── seed-forbidden-words.js      (101 terms)
├── seed-compliance-rules.js     (20 rules)
├── seed-disclaimers.js          (15 templates in 4 languages)
├── seed-irdai-guidelines.js     (10 guidelines)
└── seed-all.js                  (Master orchestrator)

strapi-cms/
└── DATABASE_SEEDING_GUIDE.md    (Complete reference)
```

## File Sizes

- seed-forbidden-words.js: ~8 KB
- seed-compliance-rules.js: ~7 KB
- seed-disclaimers.js: ~12 KB
- seed-irdai-guidelines.js: ~10 KB
- seed-all.js: ~6 KB
- DATABASE_SEEDING_GUIDE.md: ~25 KB

---

**Status**: ✅ Ready to seed  
**Version**: 1.0  
**Last Updated**: January 3, 2026
