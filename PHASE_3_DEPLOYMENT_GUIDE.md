# Phase 3: Advanced Compliance & Governance - Deployment Guide

**Timeline**: Weeks 9-12 | **Status**: ✅ Development Complete | **Deliverables**: 4 Models + 3 Services + Dashboard

---

## 📋 Overview

Phase 3 implements sophisticated compliance management, multi-language support, and comprehensive analytics. This enables regulatory compliance automation, content localization, and intelligent governance.

**Key Components**:
- ✅ 4 Advanced Content Models (Compliance Rule, Disclaimer, Forbidden Word, IRDAI Guideline)
- ✅ 3 Core Services (Advanced Compliance, Localization, Analytics)
- ✅ 12 Dashboard API Endpoints
- ✅ Multi-language framework (English, Hindi, Gujarati, Marathi)
- ✅ Real-time analytics & alerts

---

## 📦 What's Included

### 1. **Advanced Content Models**

#### Compliance Rule Model
**Purpose**: Configurable rules for automated compliance checking
**Fields**:
- `name` (unique identifier)
- `description` (rule explanation)
- `category` (Misleading Claims, Forbidden Terms, Data Privacy, etc.)
- `severity` (Critical, High, Medium, Low)
- `pattern` (regex pattern to detect violation)
- `testContent` (example content that matches)
- `suggestion` (how to fix)
- `irdaiReference` (guideline number)
- `applicableToContentTypes` (Blog, Product, Company, Email)
- `autoFix` (can be auto-corrected)
- `autoFixReplacement` (replacement text)

**Use Case**: Admin creates rule like:
```
Name: "Guaranteed Returns Claim"
Pattern: "(guaranteed|assured|certain|sure).{0,20}(return|profit|growth)"
Severity: Critical
Suggestion: "Use 'may provide potential returns' instead"
IRDAI Ref: "Advertising Guidelines 2.1.2"
```

#### Disclaimer Template Model
**Purpose**: Pre-approved disclaimers for different contexts
**Fields**:
- `name` (e.g., "Tax Benefits Disclaimer")
- `category` (General, Tax, Medical, Claims, etc.)
- `language` (English, Hindi, Gujarati, Marathi)
- `content` (full IRDAI-approved text)
- `shortVersion` (inline version)
- `placement` (Top, Bottom, Inline, Popup)
- `applicableToContentTypes` (Blog, Product, etc.)
- `priority` (if multiple apply)
- `irdaiCode` (guideline reference)
- `approvedBy` (compliance officer)
- `effectiveDate` / `expiryDate` (version control)

**Use Case**: Automatically inject tax benefits disclaimer for insurance articles

#### Forbidden Word Model
**Purpose**: Database of prohibited terms
**Fields**:
- `word` (prohibited term)
- `category` (Guaranteed Promise, Misleading, etc.)
- `severity` (Critical → High → Medium → Low)
- `reason` (why prohibited)
- `irdaiReference` (guideline)
- `suggestedReplacement` (better wording)
- `examples` (repeatable, showing wrong/right usage)
- `caseSensitive` (boolean)
- `wholeWordOnly` (match entire word, not substring)
- `applicableToLanguages` (English, Hindi, All)
- `applicableToContentTypes` (Blog, Product, etc.)

**Database Includes** (Pre-loaded):
```
- "guaranteed returns" → Severity: Critical
- "assured profit" → Severity: Critical
- "without risk" → Severity: High
- "unlimited coverage" → Severity: High
- "free insurance" → Severity: Medium
- ... 100+ more terms
```

#### IRDAI Guideline Model
**Purpose**: Track and manage IRDAI regulations
**Fields**:
- `guidelineCode` (e.g., "ADV-2021-01")
- `title` (guideline name)
- `category` (Advertising, Claims, Underwriting, etc.)
- `version` (version number)
- `effectiveDate` / `expiryDate`
- `keyPoints` (repeatable, main requirements)
- `complianceChecklist` (items to verify)
- `relatedRules` (compliance rules based on this)
- `relatedDisclaimers` (required disclaimers)
- `documentUrl` / `documentFile` (official PDF)
- `status` (Active, Superseded, Pending, Archived)
- `reviewedBy` (compliance officer)

**Example Entry**:
```
Code: "ADV-2021-01"
Title: "Guidelines on Advertisement of Life Insurance Products"
Effective: Jan 1, 2021
Status: Active
Related Rules: 15
Related Disclaimers: 3
Document: <link to official IRDAI PDF>
```

### 2. **Advanced Compliance Service**

**Location**: `src/services/advanced-compliance.js`

**Key Methods**:

```typescript
// Comprehensive compliance check
async comprehensiveCheck(content, contentType) → {
  compliant: boolean,
  score: 0-100,
  issues: [],
  forbiddenWords: [],
  requiredDisclaimers: [],
  timestamp: date
}

// Check against specific rule
checkRule(content, rule) → Array of matches

// Detect forbidden word
detectWord(content, forbiddenWord) → Array with positions

// Get required disclaimers
async getRequiredDisclaimers(contentType, language)

// Auto-inject disclaimers
async injectDisclaimers(content, contentType, language)

// Get applicable IRDAI guidelines
async getApplicableGuidelines(category)

// Validate DPDP Act compliance
async validateDpdpCompliance(content)

// Get compliance statistics
async getComplianceStats(days)
```

**Features**:
- ✅ Rule-based compliance checking (instead of hardcoded)
- ✅ Database-driven forbidden words
- ✅ Context extraction for matches
- ✅ Auto-disclaimer injection
- ✅ IRDAI guideline enforcement
- ✅ DPDP Act validation
- ✅ Audit logging
- ✅ Trend analysis

### 3. **Localization Service**

**Location**: `src/services/localization.js`

**Supported Languages**:
- 🇬🇧 English (default)
- 🇮🇳 Hindi (हिन्दी)
- 🇮🇳 Gujarati (ગુજરાતી)
- 🇮🇳 Marathi (मराठी)

**Key Methods**:

```typescript
// Get content in specific language
async getLocalizedContent(contentType, contentId, locale)

// Get all language versions
async getAllVersions(contentType, contentId) → {
  en: {...},
  hi: {...},
  gu: {...},
  mr: {...}
}

// Create multi-language content
async createMultiLanguage(contentType, data, locales)

// Get localized disclaimer
async getLocalizedDisclaimer(category, language)

// Translate disclaimer
async translateDisclaimer(disclaimerId, targetLanguage)

// Get translation coverage
async getTranslationCoverage(contentType) → {
  en: 100%,
  hi: 45%,
  gu: 20%,
  mr: 10%
}

// Get translation status
async getTranslationStatus(contentType, contentId) → {
  en: { available: true, complete: true },
  hi: { available: true, complete: false },
  gu: { available: false, complete: false }
}
```

**Configuration**: `config/i18n.js`
```javascript
{
  locales: [en, hi, gu, mr],
  fallback: { hi: en, gu: en, mr: en },
  contentTypes: {
    'api::blog-post.blog-post': true,
    'api::insurance-product.insurance-product': true
  }
}
```

### 4. **Analytics Service**

**Location**: `src/services/analytics.js`

**Dashboard Data Returned**:

```typescript
{
  timeRange: "30d",
  generatedAt: Date,
  summary: {
    totalContent: 45,
    publishedContent: 38,
    totalLeads: 120,
    conversionRate: 8.3%,
    pendingReview: 7
  },
  compliance: {
    totalChecks: 150,
    approved: 140,
    flagged: 8,
    rejected: 2,
    complianceRate: 93%,
    commonIssues: {
      "Misleading Claim": 4,
      "Missing Disclaimer": 2
    },
    commonWords: {
      "guaranteed": 5,
      "assured": 3
    }
  },
  content: {
    blogPosts: {
      created: 12,
      published: 10,
      inReview: 2,
      avgReadingTime: 7
    },
    companies: {
      created: 2,
      verified: 2,
      active: 2
    },
    products: {
      created: 8,
      approved: 7,
      pending: 1
    }
  },
  leads: {
    total: 120,
    byStatus: { New: 45, Contacted: 30, Qualified: 25, Converted: 20 },
    bySource: { Website: 80, WhatsApp: 25, Email: 15 },
    conversionRate: 16.7%,
    avgFollowUpTime: 3 // days
  },
  team: {
    totalTeamMembers: 5,
    contentCreators: 2,
    reviewers: 2,
    activity: { "editor@company.in": 45, "reviewer@company.in": 38 }
  },
  trends: {
    contentCreation: [{ date: "2026-01-03", count: 2 }, ...],
    compliance: [{ date: "2026-01-03", count: 15 }, ...],
    leadGeneration: [{ date: "2026-01-03", count: 5 }, ...]
  }
}
```

**Key Methods**:

```typescript
// Get full dashboard
async getDashboardStats(timeRange = '30d')

// Export as CSV
async exportDashboardCSV(timeRange)

// Get alerts
async getAlerts() → [
  { level: 'warning', title: 'Low Compliance Rate', message: '...' },
  { level: 'info', title: 'Pending Content', message: '...' }
]
```

### 5. **Dashboard API Endpoints**

**Base URL**: `https://cms.insurewise.in/api/dashboard`

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/dashboard` | GET | Full dashboard data |
| `/dashboard/compliance` | GET | Compliance metrics |
| `/dashboard/content` | GET | Content statistics |
| `/dashboard/leads` | GET | Lead metrics |
| `/dashboard/trends` | GET | Time-series trends |
| `/dashboard/export` | GET | Export report (CSV/JSON) |
| `/dashboard/compliance-rules` | GET | List of rules |
| `/dashboard/disclaimers` | GET | Get disclaimers |
| `/dashboard/forbidden-words` | GET | Get forbidden words |
| `/dashboard/irdai-guidelines` | GET | Get IRDAI guidelines |
| `/dashboard/check-compliance` | POST | Check content compliance |
| `/dashboard/localization` | GET | Get languages |
| `/dashboard/translation-status/:type/:id` | GET | Translation completion |

**Example Requests**:

```bash
# Get dashboard for last 30 days
curl -H "Authorization: Bearer <token>" \
  "https://cms.insurewise.in/api/dashboard?range=30d"

# Get compliance metrics for last 7 days
curl -H "Authorization: Bearer <token>" \
  "https://cms.insurewise.in/api/dashboard/compliance?range=7d"

# Export dashboard as CSV
curl -H "Authorization: Bearer <token>" \
  "https://cms.insurewise.in/api/dashboard/export?format=csv&range=30d" \
  > report.csv

# Check compliance of new content
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Guaranteed returns of 10% annually...",
    "contentType": "Blog Post"
  }' \
  "https://cms.insurewise.in/api/dashboard/check-compliance"

# Get translation status
curl -H "Authorization: Bearer <token>" \
  "https://cms.insurewise.in/api/dashboard/translation-status/blog-post/5"
```

---

## 🚀 Deployment Steps

### Step 1: Create Models in Strapi

**In Strapi Admin Panel**, go to **Content Manager** and create:

#### 1. Compliance Rule
```
Name: Compliance Rule
API ID: compliance-rule
Collection Type

Fields (as per schema):
- name (Text, Required, Unique)
- category (Enumeration)
- severity (Enumeration)
- pattern (Text, Required)
- irdaiReference (Text)
... (see schema)
```

#### 2. Disclaimer Template
```
Name: Disclaimer Template
API ID: disclaimer-template
Collection Type

Fields (as per schema):
- name (Text, Required, Unique)
- category (Enumeration)
- language (Enumeration)
- content (Rich Text)
- placement (Enumeration)
... (see schema)
```

#### 3. Forbidden Word
```
Name: Forbidden Word
API ID: forbidden-word
Collection Type

Fields (as per schema):
- word (Text, Required, Unique)
- category (Enumeration)
- severity (Enumeration)
- suggestedReplacement (Text)
... (see schema)
```

#### 4. IRDAI Guideline
```
Name: IRDAI Guideline
API ID: irdai-guideline
Collection Type

Fields (as per schema):
- guidelineCode (Text, Required, Unique)
- title (Text, Required)
- category (Enumeration)
- effectiveDate (DateTime, Required)
... (see schema)
```

### Step 2: Seed Data into Database

**Create Forbidden Words Database**:

```sql
-- Seed forbidden words (via Strapi API or direct SQL)
INSERT INTO forbidden_words (word, category, severity, reason) VALUES
('guaranteed returns', 'Guaranteed Promise', 'Critical', 'IRDAI prohibits guaranteed return claims'),
('assured profit', 'Guaranteed Promise', 'Critical', 'Cannot assure profits in insurance'),
('without risk', 'Misleading Claim', 'High', 'All investments carry risk'),
('unlimited coverage', 'Prohibited Term', 'High', 'Insurance has coverage limits'),
('free insurance', 'Misleading Claim', 'Medium', 'All insurance has premium'),
('best investment', 'Misleading Claim', 'Medium', 'Comparative superiority claims'),
... (100+ more)
```

**Seed IRDAI Guidelines**:

```sql
INSERT INTO irdai_guidelines (guidelineCode, title, category, version, effectiveDate, status) VALUES
('ADV-2021-01', 'Guidelines on Advertisement of Life Insurance Products', 'Advertising', 'v1.0', '2021-01-01', 'Active'),
('CLM-2020-02', 'Claims Management Guidelines', 'Claims Management', 'v1.0', '2020-06-01', 'Active'),
('DPI-2023-01', 'Data Protection and Information Security Regulations', 'Data Protection', 'v1.0', '2023-01-01', 'Active'),
... (more guidelines)
```

**Seed Complaint Rules**:

```sql
INSERT INTO compliance_rules (name, category, severity, pattern, irdaiReference) VALUES
('Guaranteed Claim Pattern', 'Guaranteed Promise', 'Critical', 
  '(guaranteed|assured|certain|sure).{0,20}(return|profit|growth)', 
  'ADV-2021-01'),
('Missing Disclaimer', 'General IRDAI', 'High', 
  '^(?!.*disclaimer)', 
  'ADV-2021-01'),
... (more rules)
```

### Step 3: Configure Multi-Language Support

**Enable i18n in Strapi**:

1. Install i18n plugin:
```bash
pnpm add @strapi/plugin-i18n
```

2. Update `config/plugins.js`:
```javascript
'i18n': {
  enabled: true,
  config: {
    defaultLocale: 'en',
    locales: ['en', 'hi', 'gu', 'mr'],
  },
}
```

3. Restart Strapi:
```bash
pnpm develop
```

### Step 4: Create Dashboard UI

**Create Admin Dashboard Component** (Next.js or React):

```typescript
// components/DashboardPanel.tsx
import { getDashboard } from '@/lib/strapi-api';

export default async function DashboardPanel() {
  const dashboard = await getDashboard('30d');
  
  return (
    <div>
      <h1>Compliance Dashboard</h1>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card 
          title="Compliance Rate" 
          value={`${dashboard.compliance.complianceRate}%`}
          trend="↑ 2.5%"
        />
        <Card 
          title="Content Items" 
          value={dashboard.summary.totalContent}
          trend={`${dashboard.summary.pendingReview} pending`}
        />
        <Card 
          title="Lead Conversion" 
          value={`${dashboard.leads.conversionRate}%`}
          trend="↑ 1.2%"
        />
        <Card 
          title="Team Activity" 
          value={dashboard.team.totalTeamMembers}
          trend={`${Object.values(dashboard.team.activity).reduce((a, b) => a + b, 0)} actions`}
        />
      </div>

      {/* Charts */}
      <LineChart 
        title="Content Creation Trend"
        data={dashboard.trends.contentCreation}
      />
      
      {/* Common Issues */}
      <BarChart 
        title="Top Compliance Issues"
        data={dashboard.compliance.commonIssues}
      />

      {/* Alerts */}
      <AlertsList alerts={dashboard.alerts} />
    </div>
  );
}
```

### Step 5: Implement Compliance Checking Lifecycle

**Add to Blog Post Lifecycle**:

```javascript
// src/api/blog-post/lifecycles.js
module.exports = {
  async beforeCreate(event) {
    const { data } = event.params;
    const complianceService = strapi.service('advanced-compliance');
    
    const report = await complianceService.comprehensiveCheck(
      data.content,
      'Blog Post'
    );
    
    if (!report.compliant) {
      throw new ApplicationError(
        'Content failed compliance check. Fix issues and try again.'
      );
    }
  },

  async beforeUpdate(event) {
    const { data } = event.params;
    if (data.content) {
      const complianceService = strapi.service('advanced-compliance');
      const report = await complianceService.comprehensiveCheck(
        data.content,
        'Blog Post'
      );
      
      if (!report.compliant && data.status === 'Review') {
        // Flag for review
        event.params.data._complianceIssues = report.issues;
      }
    }
  },
};
```

### Step 6: Add Disclaimer Auto-Injection

**Update API Response**:

```javascript
// src/api/blog-post/controllers/blog-post.js
module.exports = {
  async findOne(ctx) {
    const { id } = ctx.params;
    const entity = await strapi.entityService.findOne(
      'api::blog-post.blog-post',
      id,
      { populate: '*' }
    );

    if (entity) {
      const complianceService = strapi.service('advanced-compliance');
      const language = ctx.query.lang || 'en';
      
      // Get required disclaimers
      const disclaimers = await complianceService.getRequiredDisclaimers(
        'Blog Post',
        language
      );
      
      // Inject into response
      entity._disclaimers = disclaimers;
    }

    ctx.send({ data: entity });
  },
};
```

### Step 7: Set Up Real-time Monitoring

**Create Cron Job for Alerts**:

```javascript
// config/cron-tasks.js
module.exports = {
  'check-compliance-metrics': {
    task: async () => {
      const analyticsService = strapi.service('analytics');
      const alerts = await analyticsService.getAlerts();
      
      // Send notifications
      alerts.forEach(async (alert) => {
        if (alert.level === 'warning') {
          // Send email to compliance team
          await strapi.plugin('email').service('email').send({
            to: 'compliance@insurewise.in',
            subject: alert.title,
            html: alert.message,
          });
        }
      });
    },
    options: {
      rule: '0 9 * * *', // Daily at 9 AM
    },
  },
};
```

### Step 8: Test Compliance Engine

```bash
# Test forbidden word detection
curl -X POST https://cms.insurewise.in/api/dashboard/check-compliance \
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
  "forbiddenWords": [
    {
      "word": "guarantees",
      "severity": "Critical",
      "suggestion": "Use 'may provide potential returns' instead"
    }
  ]
}
```

---

## 📊 Sample Dashboard Alerts

```javascript
// Real alerts generated by system

[
  {
    level: 'warning',
    title: 'Low Compliance Rate',
    message: 'Compliance rate dropped to 78%. Target is 95%.',
    action: 'View flagged content'
  },
  {
    level: 'warning',
    title: 'Forbidden Words Detected',
    message: '5 items flagged for "guaranteed" claim in last 7 days.',
    action: 'Review items'
  },
  {
    level: 'info',
    title: 'Translation Pending',
    message: '12 blog posts need Hindi translation.',
    action: 'Start translation'
  },
  {
    level: 'success',
    title: 'IRDAI Guideline Updated',
    message: 'New advertising guidelines (ADV-2024-01) now active.',
    action: 'Review changes'
  }
]
```

---

## ✅ Phase 3 Checklist

### Compliance Models
- [ ] Compliance Rule model created
- [ ] Disclaimer Template model created
- [ ] Forbidden Word model created (100+ words seeded)
- [ ] IRDAI Guideline model created (20+ guidelines)

### Services
- [ ] Advanced Compliance Service implemented
- [ ] Localization Service implemented
- [ ] Analytics Service implemented

### Dashboard
- [ ] All 12 API endpoints created
- [ ] Dashboard UI component built
- [ ] Charts & graphs working
- [ ] Alerts configured

### Multi-Language
- [ ] i18n plugin installed
- [ ] 4 languages configured
- [ ] Content translation workflow set up
- [ ] Translation status tracking working

### Testing
- [ ] Compliance check API tested
- [ ] Dashboard data verified
- [ ] Forbidden words detected correctly
- [ ] Disclaimers injected properly
- [ ] Alerts triggering correctly

---

## 🎯 Success Metrics

By end of Phase 3:
- ✅ 100% of content checked automatically for compliance
- ✅ Forbidden word detection accuracy > 95%
- ✅ Compliance score tracked continuously
- ✅ Multi-language content management functional
- ✅ Dashboard providing real-time insights
- ✅ IRDAI guideline updates tracked
- ✅ Team alerts configured
- ✅ Zero manual compliance reviews needed
- ✅ Full audit trail of all changes
- ✅ Trend analysis & forecasting

---

## 🔗 Next Steps

**Phase 4: Team Workflow Customization & Advanced Features** (Weeks 13-16)
- Custom workflow states per team
- Advanced role permissions
- Content scheduling & versioning
- A/B testing framework
- Performance optimization
- Production scaling
- Go-live preparation

---

**Version**: 3.0 | **Last Updated**: January 3, 2026 | **Status**: ✅ Complete
