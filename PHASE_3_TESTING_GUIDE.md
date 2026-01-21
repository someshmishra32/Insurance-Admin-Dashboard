# Phase 3: Testing & Validation Guide

**Purpose**: Comprehensive testing procedures for compliance engine, multi-language support, and dashboard

---

## 1. Compliance Engine Testing

### 1.1 Forbidden Word Detection

**Test Case 1.1.1**: Single Forbidden Word
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "This plan guarantees 10% returns annually",
    "contentType": "Blog Post"
  }'

# Expected response:
{
  "compliant": false,
  "score": 45,
  "forbiddenWords": [{
    "word": "guarantees",
    "position": 10,
    "severity": "Critical",
    "suggestion": "Use 'may provide potential' instead"
  }],
  "issues": [...]
}
```

**Test Case 1.1.2**: Multiple Forbidden Words
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Guaranteed returns of 15% without any risk. Unlimited coverage assured.",
    "contentType": "Blog Post"
  }'

# Should detect: "guaranteed", "without any risk", "unlimited", "assured"
# Expected score: 10-20 (very low compliance)
```

**Test Case 1.1.3**: Case Sensitivity
```bash
# Test: "GUARANTEED" vs "guaranteed" vs "Guaranteed"
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "GUARANTEED returns - Guaranteed profits - guaranteed growth",
    "contentType": "Blog Post"
  }'

# Should detect all variations
```

**Test Case 1.1.4**: Substring Detection
```bash
# Test: "quaranteed" shouldn't match "guaranteed"
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "This quaranteed period covers 30 days",
    "contentType": "Blog Post"
  }'

# Should NOT detect (case: wholeWordOnly=true in database)
```

### 1.2 Rule-Based Compliance

**Test Case 1.2.1**: Misleading Claims Rule
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Our insurance is definitely the best in the market",
    "contentType": "Product"
  }'

# Expected: Rule violation for "best" (comparative superiority)
# Score should be ~60-70%
```

**Test Case 1.2.2**: Missing Disclaimer Rule
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Tax benefits available under Section 80D",
    "contentType": "Blog Post"
  }'

# Expected: Flag for missing disclaimer
# Response includes requiredDisclaimers array
```

**Test Case 1.2.3**: Data Privacy Rule
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "We collect customer SSN and bank details without consent",
    "contentType": "Email"
  }'

# Expected: Critical severity - DPDP violation
# Score: 10-20%
```

### 1.3 Auto-Fix Feature Testing

**Test Case 1.3.1**: Auto-Fixable Words
```bash
# Word: "guaranteed" → Suggestion: "may provide potential"
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "We guarantee 12% annual returns on investment",
    "contentType": "Blog Post",
    "autoFix": true
  }'

# Expected: 
# {
#   "compliant": true,
#   "fixedContent": "We may provide potential 12% annual returns on investment",
#   "changesApplied": 1
# }
```

---

## 2. Disclaimer Injection Testing

### 2.1 Category-Based Disclaimers

**Test Case 2.1.1**: Tax Benefits Disclaimer
```bash
# Blog post about tax benefits
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Section 80D allows tax deduction up to ₹1,50,000",
    "contentType": "Blog Post"
  }'

# Expected: requiredDisclaimers includes "Tax Benefits Disclaimer"
{
  "requiredDisclaimers": [{
    "id": "disc_123",
    "name": "Tax Benefits Disclaimer",
    "category": "Tax",
    "placement": "Bottom",
    "content": "Tax benefits are based on current laws..."
  }]
}
```

**Test Case 2.1.2**: Medical/Health Disclaimer
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Critical illness insurance covers hospitalization for various diseases",
    "contentType": "Product"
  }'

# Expected: requiredDisclaimers includes "Medical Disclaimer"
```

**Test Case 2.1.3**: Claims Disclaimer
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Submit claim within 30 days of incident",
    "contentType": "Blog Post"
  }'

# Expected: requiredDisclaimers includes "Claims Disclaimer"
```

### 2.2 Language-Specific Disclaimers

**Test Case 2.2.1**: Hindi Disclaimer
```bash
# Create blog post with Hindi content
# System should return disclaimers in Hindi

# DB check: Verify disclaimer translations exist
curl http://localhost:1337/api/dashboard/disclaimers?language=hi \
  -H "Authorization: Bearer <token>"

# Should return 20+ disclaimers in Hindi
```

**Test Case 2.2.2**: Multi-Language Injection
```bash
# Blog post with localizations
# Each localization should get appropriate language disclaimers

curl http://localhost:1337/api/blog-posts/5?locale=hi \
  -H "Authorization: Bearer <token>"

# Should return:
# - Hindi content
# - Hindi disclaimers
# - Hindi metadata
```

---

## 3. Multi-Language Support Testing

### 3.1 Content Creation

**Test Case 3.1.1**: Create Multi-Language Blog Post
```bash
curl -X POST http://localhost:1337/api/blog-posts \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "title": "Term vs Whole Life Insurance",
      "slug": "term-vs-whole-life",
      "content": "English content here...",
      "locale": "en",
      "localizations": [
        {
          "locale": "hi",
          "title": "अवधि बनाम संपूर्ण जीवन बीमा",
          "content": "हिंदी सामग्री यहाँ..."
        },
        {
          "locale": "gu",
          "title": "મુદત વિ સંપૂર્ણ જીવન વીમો",
          "content": "ગુજરાતી સામગ્રી અહીં..."
        }
      ]
    }
  }'

# Expected: Single entry with 3 locale variants
```

**Test Case 3.1.2**: Query Specific Language
```bash
# Get English version
curl http://localhost:1337/api/blog-posts/1?locale=en \
  -H "Authorization: Bearer <token>"

# Get Hindi version
curl http://localhost:1337/api/blog-posts/1?locale=hi \
  -H "Authorization: Bearer <token>"

# Both should return correct language content
```

### 3.2 Translation Status Tracking

**Test Case 3.2.1**: Get Translation Coverage
```bash
curl http://localhost:1337/api/dashboard/translation-coverage/blog-post \
  -H "Authorization: Bearer <token>"

# Expected response:
{
  "contentType": "blog-post",
  "coverage": {
    "en": { "total": 25, "translated": 25, "percent": 100 },
    "hi": { "total": 25, "translated": 12, "percent": 48 },
    "gu": { "total": 25, "translated": 5, "percent": 20 },
    "mr": { "total": 25, "translated": 0, "percent": 0 }
  },
  "gaps": [
    { "contentId": 5, "locale": "hi", "title": "Term vs Whole Life" },
    { "contentId": 7, "locale": "gu", "title": "Health Insurance Tips" }
  ]
}
```

**Test Case 3.2.2**: Translation Status for Single Item
```bash
curl http://localhost:1337/api/dashboard/translation-status/blog-post/5 \
  -H "Authorization: Bearer <token>"

# Expected:
{
  "contentId": 5,
  "contentTitle": "Term vs Whole Life Insurance",
  "languages": {
    "en": { "available": true, "complete": true, "lastUpdated": "2026-01-03" },
    "hi": { "available": true, "complete": true, "lastUpdated": "2026-01-02" },
    "gu": { "available": false, "complete": false, "lastUpdated": null },
    "mr": { "available": false, "complete": false, "lastUpdated": null }
  }
}
```

### 3.3 Content Fallback Chain

**Test Case 3.3.1**: Fallback to English
```bash
# Request Marathi version of blog that only exists in English
curl http://localhost:1337/api/blog-posts/1?locale=mr \
  -H "Authorization: Bearer <token>"

# Config: { hi: en, gu: en, mr: en }
# Should return: English content (with locale fallback noted)
```

---

## 4. IRDAI Guideline Testing

### 4.1 Guideline Versioning

**Test Case 4.1.1**: Create New Guideline Version
```bash
# Old guideline
POST /api/irdai-guidelines
{
  "guidelineCode": "ADV-2021-01",
  "version": "v1.0",
  "effectiveDate": "2021-01-01",
  "status": "Active"
}

# New version released
POST /api/irdai-guidelines
{
  "guidelineCode": "ADV-2024-01",
  "version": "v2.0",
  "effectiveDate": "2024-01-01",
  "status": "Active"
}

# Verify old version superseded
PUT /api/irdai-guidelines/1
{
  "status": "Superseded",
  "supersededBy": "ADV-2024-01"
}
```

**Test Case 4.1.2**: Retrieve Active Guidelines
```bash
curl http://localhost:1337/api/dashboard/irdai-guidelines?status=Active \
  -H "Authorization: Bearer <token>"

# Should return only active guidelines
# Exclude Superseded and Archived
```

### 4.2 Related Rules & Disclaimers

**Test Case 4.2.1**: Get Related Compliance Rules
```bash
curl http://localhost:1337/api/irdai-guidelines/1 \
  -H "Authorization: Bearer <token>"

# Expected:
{
  "id": 1,
  "guidelineCode": "ADV-2021-01",
  "relatedRules": [
    { "id": 5, "name": "Guaranteed Claim Pattern" },
    { "id": 8, "name": "Misleading Claims Rule" },
    { "id": 12, "name": "Missing Disclaimer" }
  ],
  "relatedDisclaimers": [
    { "id": 3, "name": "Insurance Disclaimer" },
    { "id": 7, "name": "IRDAI Regulation Notice" }
  ]
}
```

---

## 5. Dashboard Analytics Testing

### 5.1 Metrics Calculation

**Test Case 5.1.1**: Compliance Rate
```bash
curl http://localhost:1337/api/dashboard/compliance?range=7d \
  -H "Authorization: Bearer <token>"

# Should calculate:
# complianceRate = (approved / totalChecks) * 100
# For example: (140/150)*100 = 93.3%
```

**Test Case 5.1.2**: Content Statistics
```bash
curl http://localhost:1337/api/dashboard/content?range=30d \
  -H "Authorization: Bearer <token>"

# Should return:
{
  "blogPosts": {
    "created": 12,
    "published": 10,
    "inReview": 2,
    "avgReadingTime": 7
  },
  "companies": {
    "created": 2,
    "verified": 2,
    "active": 2
  },
  "products": {
    "created": 8,
    "approved": 7,
    "pending": 1
  }
}
```

**Test Case 5.1.3**: Lead Conversion Trend
```bash
curl http://localhost:1337/api/dashboard/trends?range=30d \
  -H "Authorization: Bearer <token>"

# Should return time series data:
{
  "contentCreation": [
    { "date": "2025-12-28", "count": 2 },
    { "date": "2025-12-29", "count": 3 },
    ...
  ],
  "leadGeneration": [
    { "date": "2025-12-28", "count": 18 },
    { "date": "2025-12-29", "count": 22 },
    ...
  ]
}
```

### 5.2 Report Export

**Test Case 5.2.1**: CSV Export
```bash
curl http://localhost:1337/api/dashboard/export?format=csv&range=30d \
  -H "Authorization: Bearer <token>" \
  > report.csv

# Verify CSV contains:
# - Compliance metrics
# - Content statistics
# - Lead data
# - Team activity
# - Timestamp
```

**Test Case 5.2.2**: JSON Export
```bash
curl http://localhost:1337/api/dashboard/export?format=json&range=30d \
  -H "Authorization: Bearer <token>"

# Should return complete JSON structure with all metrics
```

---

## 6. Integration Testing

### 6.1 Full Workflow

**Test Case 6.1.1**: Blog Post Compliance Workflow
```
1. Editor creates blog post
   POST /api/blog-posts { content: "Some insurance content..." }

2. System automatically checks compliance
   - Runs against all rules
   - Detects forbidden words
   - Identifies required disclaimers
   - Calculates compliance score

3. If compliant > 90%
   - Auto-approve
   - Schedule for publication

4. If compliant < 90%
   - Send to reviewer
   - Flag specific issues
   - Suggest fixes

5. Dashboard updates in real-time
   - New entry in content stats
   - Compliance metrics updated
   - Trends recalculated
```

**Test Case 6.1.2**: Multi-Language Publication
```
1. Content creator publishes blog in English
   - Compliance check passes
   - Published immediately

2. Translator creates Hindi version
   - System flags for compliance review
   - Checks Hindi forbidden words
   - Injects Hindi disclaimers
   - If compliant, translates metadata

3. Reviewer approves Hindi version
   - Both English & Hindi live
   - Dashboard shows 2/3 languages complete

4. Gujarati translation in progress
   - Dashboard shows translation coverage: 66%
   - Alerts team about missing translations
```

### 6.2 Real-Time Updates

**Test Case 6.2.1**: Dashboard Updates on Publish
```
1. Compliance rule updated
   - All future checks use new rule
   - Historical data recalculated
   - Alerts triggered if needed

2. New forbidden word added
   - Immediately available in checks
   - Revalidate recent content
   - Flag affected items

3. Guideline versioning
   - Old version marked superseded
   - New version becomes active
   - Related rules updated
```

---

## 7. Performance Testing

### 7.1 Compliance Check Speed

**Test Case 7.1.1**: Single Check Performance
```bash
time curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"content": "Long blog post content...", "contentType": "Blog Post"}'

# Expected: < 500ms response time
```

**Test Case 7.1.2**: Batch Compliance Check
```bash
# Check 100 items
for i in {1..100}; do
  curl -X POST http://localhost:1337/api/dashboard/check-compliance \
    -H "Authorization: Bearer <token>" \
    -H "Content-Type: application/json" \
    -d "{\"content\": \"Content $i\", \"contentType\": \"Blog Post\"}" &
done

# Expected: Complete within 30 seconds
# Monitor: CPU < 80%, Memory < 2GB
```

### 7.2 Dashboard Loading

**Test Case 7.2.1**: Dashboard Load Time
```bash
time curl http://localhost:1337/api/dashboard \
  -H "Authorization: Bearer <token>"

# Expected: < 1000ms
# Metrics: Compliance + Content + Leads + Trends
```

---

## 8. Error Handling Testing

### 8.1 Validation Errors

**Test Case 8.1.1**: Missing Required Fields
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "contentType": "Blog Post"
    # Missing "content"
  }'

# Expected: 400 Bad Request
# Response: { error: "Content field is required" }
```

**Test Case 8.1.2**: Invalid Content Type
```bash
curl -X POST http://localhost:1337/api/dashboard/check-compliance \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Some content",
    "contentType": "Invalid Type"
  }'

# Expected: 400 Bad Request
# Response: { error: "Invalid contentType" }
```

### 8.2 Authorization Errors

**Test Case 8.2.1**: Missing Token
```bash
curl http://localhost:1337/api/dashboard \
  # Missing Authorization header

# Expected: 401 Unauthorized
```

**Test Case 8.2.2**: Invalid Token
```bash
curl http://localhost:1337/api/dashboard \
  -H "Authorization: Bearer invalid_token"

# Expected: 401 Unauthorized
```

---

## 9. Test Checklist

### Phase 3 Testing Checklist
- [ ] All forbidden words detected correctly
- [ ] Auto-fix feature working
- [ ] Compliance score calculated accurately
- [ ] Disclaimers injected automatically
- [ ] Multi-language content working
- [ ] Translation status tracking accurate
- [ ] IRDAI guideline versioning functional
- [ ] Dashboard metrics calculating correctly
- [ ] Export (CSV/JSON) working
- [ ] Response times < 1000ms
- [ ] Error handling proper
- [ ] Authorization working
- [ ] Audit logs created
- [ ] Alerts triggered appropriately
- [ ] Real-time updates functional

---

## 10. Known Limitations & Workarounds

| Issue | Workaround |
|-------|-----------|
| Large documents slow | Implement pagination for checks |
| Language fallback delays | Cache English versions locally |
| Rule regex complexity | Use simpler patterns, combine rules |
| High disclaimer injection | Implement smart placement logic |

---

**Version**: 1.0 | **Status**: ✅ Ready | **Date**: January 3, 2026
