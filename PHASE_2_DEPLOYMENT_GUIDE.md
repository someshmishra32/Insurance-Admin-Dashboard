# Phase 2: Content Models & Integration - Deployment Guide

**Timeline**: Weeks 5-8 | **Status**: ✅ Development Complete | **Deliverables**: 15 Models + APIs

---

## 📋 Overview

Phase 2 establishes the content management layer and integrates the Strapi CMS with the Next.js frontend. This phase creates the editorial workflow, compliance system, and data synchronization infrastructure.

**Key Components**:
- ✅ 5 Content Models (Blog Post, Company, Product, Lead, Compliance Log)
- ✅ 9 Reusable Components (Tag, Feature, Rider, etc.)
- ✅ 2 Core Services (Compliance, Workflow)
- ✅ Next.js API Integration
- ✅ Webhook System for real-time updates
- ✅ ISR Cache Revalidation

---

## 📦 What's Included

### 1. **Content Models** (All Created)

#### Blog Post Model
**Purpose**: Educational articles and guides
**Fields**: 
- `title` (string, required)
- `slug` (unique identifier)
- `excerpt` (text)
- `content` (richtext)
- `author` (relation to user)
- `category` (Health, Life, Comparison, Claims, Government, Tips, FAQ)
- `status` (Draft → Review → Approved → Published → Archived)
- `tags` (repeatable component)
- `featuredImage` (media)
- `compliance` (component with disclaimer, IRDAI approval)
- `readingTime` (integer)
- `viewCount` (integer)

**Location**: `/src/api/blog-post/content-types/blog-post/schema.json`

#### Insurance Company Model
**Purpose**: Insurance provider details
**Fields**:
- `name` (string, unique, required)
- `isinCode` (string, 12 chars, IRDAI code)
- `logo` (media)
- `website` (URL)
- `establishedYear` (integer)
- `claimSettlementRatio` (decimal, 0-100)
- `avgApprovalTime` (enum)
- `hospitalNetwork` (integer)
- `rating` (decimal, 0-5)
- `products` (relation to Insurance Product)
- `status` (Active, Inactive, Suspended)
- `isVerified` (boolean, IRDAI approved)
- `regulatoryNotes` (text)

**Location**: `/src/api/insurance-company/content-types/insurance-company/schema.json`

#### Insurance Product Model
**Purpose**: Individual insurance plans
**Fields**:
- `name` (string, required)
- `type` (enum: Term, Health, ULIP, Endowment, etc.)
- `company` (relation to Company)
- `coverage` (decimal)
- `minimumAge` / `maximumAge` (integers)
- `premiumRange` (component with min/max)
- `features` (repeatable component)
- `riders` (repeatable component)
- `brochureUrl` + `brochureFile` (media)
- `inclusionsExclusions` (component)
- `approvalStatus` (Pending, Approved, Rejected, Discontinued)
- `taxBenefits` (text)

**Location**: `/src/api/insurance-product/content-types/insurance-product/schema.json`

#### Lead Model
**Purpose**: Customer leads from website
**Fields**:
- `email` (email, required)
- `name` (string)
- `phone` (string, required)
- `insuranceType` (enum)
- `coverageAmount` (decimal)
- `source` (Website Form, WhatsApp, Blog, etc.)
- `status` (New → Contacted → Qualified → Proposal Sent → Converted)
- `priority` (Low, Medium, High, Urgent)
- `notes` (richtext)
- `followUpDate` (datetime)
- `assignedTo` (relation to user)
- `conversationHistory` (repeatable component)
- `consentGiven` (boolean, DPDP Act)
- `tags` (repeatable)

**Location**: `/src/api/lead/content-types/lead/schema.json`

#### Compliance Log Model
**Purpose**: Track all compliance checks
**Fields**:
- `content` (text, the actual content checked)
- `contentType` (Blog Post, Product, Email, etc.)
- `contentId` (string)
- `status` (Approved, Flagged, Rejected, Pending Review)
- `checkedBy` (relation to reviewer)
- `issues` (repeatable component with details)
- `forbiddenWordsFound` (repeatable component)
- `disclaimersAdded` (repeatable component)
- `dpdpCompliant` (boolean)
- `approvedAt` (datetime)

**Location**: `/src/api/compliance-log/content-types/compliance-log/schema.json`

### 2. **Reusable Components** (9 Created)

#### Common Components:
- **Tag** - Label with slug
- **Premium Range** - Min/max pricing with currency
- **Feature** - Product feature with highlight flag
- **Rider** - Optional add-on coverage
- **Metric** - Company KPI display
- **Message** - Communication history
- **Inclusions/Exclusions** - Policy details

#### Compliance Components:
- **Blog Compliance** - Disclaimer, IRDAI approval, reviewer
- **Compliance Issue** - Flagged problems with severity
- **Forbidden Word Match** - Detected prohibited terms
- **Disclaimer** - Auto-injected legal text

**Location**: `/src/components/common/` and `/src/components/compliance/`

### 3. **Services** (2 Core Services)

#### Compliance Service (`src/services/compliance.js`)
```typescript
// Methods:
- detectForbiddenWords(content) → Array of matches
- validateIrdaiCompliance(content) → Report with issues
- validateDpdpCompliance(content) → Privacy compliance check
- getStandardDisclaimer() → IRDAI-approved text
- injectDisclaimers(content) → Content with disclaimers
```

**Key Features**:
- Detects 20+ forbidden/misleading terms
- IRDAI guideline enforcement
- DPDP Act compliance checking
- Auto-generates standard disclaimers
- Claim substantiation validation

#### Workflow Service (`src/services/workflow.js`)
```typescript
// Methods:
- transitionStatus(contentType, contentId, newStatus, user)
- getWorkflowStats() → Dashboard statistics
- getPendingReview() → Items awaiting approval
- getApprovalHistory(contentType, contentId) → Audit trail
```

**Workflow States**:
```
Draft → Review → Approved → Published
  ↓                 ↓
Rejected ← ← ← ← ←┘
  ↓
Draft (resubmit)
  ↓
Archived (final)
```

**Permission Matrix**:
| Role | Can Submit | Can Approve | Can Publish |
|------|-----------|------------|------------|
| Content Editor | ✓ | ✗ | ✗ |
| Compliance Reviewer | ✗ | ✓ | ✗ |
| Super Admin | ✓ | ✓ | ✓ |

### 4. **Next.js API Integration** (3 New Endpoints)

#### A. Strapi API Service (`lib/strapi-api.ts`)
```typescript
// Functions:
- getBlogPosts(filters) → Array of published articles
- getBlogPostBySlug(slug) → Single article
- getInsuranceCompanies(filters) → Company list
- getCompanyBySlug(slug) → Single company
- getInsuranceProducts(filters) → Product list
- createLead(data) → Create customer lead
- getComparisonData(type) → For comparison tool
- searchContent(query) → Cross-content search
- revalidateCache(paths) → ISR revalidation
```

**Features**:
- Automatic authentication with API token
- Incremental Static Regeneration (ISR) support
- Population of relations
- Error handling
- IP tracking for leads

#### B. Revalidation Endpoint (`app/api/revalidate/route.ts`)
```
POST /api/revalidate
Headers:
  x-strapi-webhook-secret: <token>
Body:
  { "paths": ["/blog", "/blog/slug", "/compare"] }
```

**Purpose**: Revalidates ISR cache when content updates

**Revalidation Rules**:
- Blog published → Revalidate `/blog`, `/blog/{slug}`
- Product updated → Revalidate `/compare`, `/learn`
- Any publish → Revalidate `/`

#### C. Webhook Receiver (`app/api/webhooks/strapi/route.ts`)
```
POST /api/webhooks/strapi
Headers:
  x-strapi-webhook-secret: <token>
```

**Handles Events**:
- `entry.publish` → Trigger revalidation
- `entry.unpublish` → Clear from cache
- `entry.delete` → Remove from frontend
- `entry.update` → Log (for drafts)

**Flow**:
```
Strapi CMS
    ↓ publishes content
Webhook triggered
    ↓
Next.js receives event
    ↓
ISR cache revalidated
    ↓
Fresh content served
```

---

## 🚀 Deployment Steps

### Step 1: Configure Environment Variables

#### Strapi CMS (`.env.local`)
```bash
# Existing from Phase 1
DATABASE_CLIENT=postgres
DATABASE_HOST=your-host
DATABASE_NAME=insurewise_cms
# ... etc

# Add for webhooks
STRAPI_WEBHOOK_SECRET=your-super-secret-webhook-key-32-chars
NEXTAUTH_URL=https://insurewise.in
```

#### Next.js Frontend (`.env.local`)
```bash
# Strapi API connection
NEXT_PUBLIC_STRAPI_URL=https://cms.insurewise.in
STRAPI_API_TOKEN=your-api-token-here
STRAPI_WEBHOOK_SECRET=your-super-secret-webhook-key-32-chars

# ISR revalidation
PRERENDER_SECRET=your-isr-secret
NEXTAUTH_URL=https://insurewise.in
```

### Step 2: Configure Strapi Webhooks

**In Strapi Admin Panel**:
1. Go to Settings → Webhooks
2. Create new webhook:

```
Name: Frontend Cache Invalidation
URL: https://insurewise.in/api/webhooks/strapi
Events: 
  - entry.publish (Blog Post)
  - entry.publish (Insurance Company)
  - entry.publish (Insurance Product)
  - entry.unpublish (all)
  - entry.delete (all)
Headers:
  x-strapi-webhook-secret: <your-webhook-secret>
```

### Step 3: Set Up API Tokens in Strapi

**Generate Admin API Token**:
1. Admin Panel → Settings → API Tokens
2. Create new token:
   - Name: "Frontend Integration"
   - Type: "Custom"
   - Duration: "Unlimited" (for production)
   - Permissions: Read-only (public endpoints)

3. Copy token and add to Next.js `.env.local`

### Step 4: Test Content Models

#### Create Test Blog Post
1. Strapi Admin → Content Manager → Blog Posts
2. Create new post:
   - Title: "Test Article"
   - Content: "Test content..."
   - Category: "Health Insurance"
   - Status: "Draft"
3. Submit for Review
4. (As reviewer) Approve and Publish

#### Create Test Company
1. Content Manager → Insurance Companies
2. Create company:
   - Name: "Test Insurance Co"
   - ISIN Code: "TEST000001IN"
   - Website: "https://example.com"
   - Status: "Active"

#### Create Test Product
1. Content Manager → Insurance Products
2. Create product:
   - Name: "Test Plan"
   - Type: "Term Insurance"
   - Company: (select test company)
   - Coverage: 50,00,000
   - Approval Status: "Approved"

### Step 5: Test API Integration

#### Test Blog Retrieval
```bash
curl "https://insurewise.in/api/blog-posts?filters[status]=Published&populate=*"
```

#### Test Lead Creation
```bash
curl -X POST "https://insurewise.in/api/leads" \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "email": "test@example.com",
      "name": "Test User",
      "phone": "+919999999999",
      "insuranceType": "Term Insurance",
      "source": "Website Form",
      "consentGiven": true
    }
  }'
```

#### Test Webhook
```bash
curl -X POST "https://insurewise.in/api/webhooks/strapi" \
  -H "x-strapi-webhook-secret: your-secret" \
  -H "Content-Type: application/json" \
  -d '{
    "event": "entry.publish",
    "model": "blog-post",
    "entry": {
      "id": 1,
      "slug": "test-article",
      "title": "Test Article"
    }
  }'
```

### Step 6: Update Next.js Blog Pages

**Change from hardcoded data to dynamic from Strapi**:

```typescript
// Before: app/blog/page.tsx
// Data from hardcoded array

// After: app/blog/page.tsx
import { getBlogPosts } from '@/lib/strapi-api';

export default async function BlogPage() {
  const posts = await getBlogPosts();
  
  return (
    <div>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <a href={`/blog/${post.slug}`}>{post.title}</a>
        </article>
      ))}
    </div>
  );
}
```

### Step 7: Update Compare Page for Dynamic Data

```typescript
// app/compare/page.tsx
import { getComparisonData, getInsuranceCompanies } from '@/lib/strapi-api';

export default async function ComparePage() {
  const companies = await getInsuranceCompanies();
  const products = await getComparisonData('Term Insurance');
  
  return (
    <div>
      {/* Render from Strapi data */}
    </div>
  );
}
```

### Step 8: Migrate Existing Content to Strapi

**Export from existing Next.js to Strapi**:

```bash
# 1. Extract blog articles from Next.js
# 2. Create corresponding posts in Strapi
# 3. Update slugs to match
# 4. Set status to "Published"
# 5. Test that pages still work
```

**Script to help migration**:
```typescript
// scripts/migrate-to-strapi.ts
import fs from 'fs';
import path from 'path';

const blogDir = 'app/blog';

async function migrateBlogs() {
  const articles = fs.readdirSync(blogDir);
  
  for (const article of articles) {
    const content = fs.readFileSync(
      path.join(blogDir, article, 'page.tsx'),
      'utf-8'
    );
    
    // Extract title, content from component
    // Create Strapi entry
    // Mark as Published
  }
}
```

### Step 9: Configure Compliance Workflow

#### Enable Compliance Checking
1. Edit Strapi `/config/plugins.js`
2. Add compliance hooks to blog-post lifecycle:

```javascript
// src/api/blog-post/lifecycles.js
module.exports = {
  async beforeCreate(event) {
    const { data } = event.params;
    
    // Run compliance check
    const compliance = strapi
      .service('compliance')
      .validateIrdaiCompliance(data);
    
    if (!compliance.compliant) {
      throw new Error('Content failed compliance check');
    }
  },

  async beforeUpdate(event) {
    // Same check on update
  },
};
```

#### Set Up Review Notifications
```javascript
// src/api/blog-post/lifecycles.js
async afterCreate(event) {
  const { result, params } = event;
  
  // Notify reviewers
  await notifyReviewers('blog-post', result);
}
```

### Step 10: Implement Lead Management Dashboard

Create new admin page in Next.js:

```typescript
// app/admin/leads/page.tsx
import { fetch } from '@/lib/strapi-api';

export default async function LeadsPage() {
  const leads = await fetch('/leads?sort=createdAt:desc&populate=assignedTo');
  
  return (
    <div>
      <h1>Leads Management</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Type</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.insuranceType}</td>
              <td>{lead.status}</td>
              <td>{lead.assignedTo?.firstname}</td>
              <td>
                <a href={`/admin/leads/${lead.id}`}>Edit</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 🔄 Content Workflow Example

### Publishing a Blog Article

**Step 1: Create (Editor)**
1. Go to Strapi Admin → Blog Posts
2. Create new post with title, content, category
3. Auto-compliance check runs
4. If issues found, editor fixes
5. Click "Submit for Review"
6. Status: Draft → Review

**Step 2: Compliance Review (Reviewer)**
1. See notification: "New content awaiting review"
2. Go to Strapi Admin → Review Queue
3. Open article
4. System shows:
   - Forbidden words found (if any)
   - Missing disclaimers
   - DPDP Act issues
5. Decide: Approve or Request Changes
6. If Approved: Status: Review → Approved

**Step 3: Publish (Admin)**
1. Article in "Approved" state
2. Click "Publish"
3. Strapi sends webhook to Next.js
4. Next.js revalidates `/blog` and `/blog/{slug}`
5. New article appears on website
6. Status: Approved → Published

**Step 4: Frontend Update**
- Blog page ISR revalidated
- New article shows in list
- Individual article page works
- URL: `/blog/article-slug`

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Content Creation                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Editor: Creates content in Strapi Admin                     │
│  System: Auto-runs compliance check                          │
│  Issues: Flagged words, missing disclaimers, DPDP issues    │
│  Status: Draft                                               │
│                                                               │
│          ↓                                                    │
│  Editor: Click "Submit for Review"                           │
│  Status: Draft → Review                                      │
│  Notification: Sent to reviewers                             │
│                                                               │
│          ↓                                                    │
│  Reviewer: Receives notification                             │
│  Reviewer: Reviews content and issues                        │
│  Decision: Approve or Request Changes                        │
│  Status: Review → Approved (or Back to Draft)                │
│                                                               │
│          ↓                                                    │
│  Admin: Clicks "Publish"                                     │
│  Strapi: Triggers webhook to Next.js                         │
│  Status: Approved → Published                                │
│                                                               │
│          ↓                                                    │
│  Webhook: POST /api/webhooks/strapi                          │
│  Event: entry.publish                                        │
│  Data: Article slug, title, content                          │
│                                                               │
│          ↓                                                    │
│  Next.js: Receives webhook                                   │
│  Next.js: Calls revalidatePath('/blog')                      │
│  Next.js: Calls revalidatePath('/blog/{slug}')               │
│                                                               │
│          ↓                                                    │
│  ISR: Regenerates blog index page                            │
│  ISR: Regenerates article page                               │
│  Fresh: Content served to users                              │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## ✅ Testing Checklist

### Strapi Setup
- [ ] All 5 content models created
- [ ] All components created
- [ ] Roles configured (Content Editor, Reviewer, Lead Manager)
- [ ] Test users created for each role
- [ ] API tokens generated
- [ ] Webhooks configured

### Next.js Integration
- [ ] `.env.local` configured with Strapi URLs
- [ ] `lib/strapi-api.ts` working
- [ ] `/api/revalidate` endpoint working
- [ ] `/api/webhooks/strapi` endpoint working
- [ ] Blog pages load from Strapi
- [ ] Compare page shows Strapi companies/products

### Workflow Testing
- [ ] Create draft post
- [ ] Submit for review (status: Draft → Review)
- [ ] Approve as reviewer (Review → Approved)
- [ ] Publish as admin (Approved → Published)
- [ ] Verify webhook fired
- [ ] Verify ISR cache revalidated
- [ ] New article visible on frontend

### Compliance Testing
- [ ] Forbidden word detection works
- [ ] IRDAI disclaimer auto-injected
- [ ] DPDP compliance check runs
- [ ] Lead consent captured

### Performance
- [ ] ISR revalidation < 3 seconds
- [ ] API response time < 500ms
- [ ] No webhook timeouts
- [ ] Cache hit rate > 95%

---

## 📞 Troubleshooting

### Webhook Not Firing
```bash
# Check Strapi webhook logs
# Settings → Webhooks → View history
# Look for 200 status code

# If failing, verify:
1. Next.js deployment URL is correct
2. Webhook secret matches env vars
3. Next.js endpoint is accessible from internet
```

### ISR Not Revalidating
```bash
# Check Next.js build logs
# Error in revalidatePath() call?
# Are path names correct?

# Test manually:
curl -X POST https://insurewise.in/api/revalidate \
  -H "x-strapi-webhook-secret: YOUR_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"paths": ["/blog"]}'
```

### Compliance Check Failing
```bash
# Run compliance service test
node scripts/test-compliance.js

# Check forbidden words config
# Verify IRDAI guidelines version
# Update if needed
```

---

## 🎯 Success Metrics

By end of Phase 2:
- ✅ All content models created and tested
- ✅ Editorial workflow operational (Draft → Published)
- ✅ Compliance system auto-checking content
- ✅ Next.js pulling content from Strapi
- ✅ ISR cache revalidating on publish
- ✅ Zero manual content sync required
- ✅ Reviewer notifications working
- ✅ Lead capture integrated
- ✅ Search across all content
- ✅ Full audit trail of changes

---

## 🔗 Next Phase

**Phase 3: Compliance & Governance System** (Weeks 9-12)
- Advanced compliance rules engine
- Auto-disclaimer injection for different content types
- Forbidden word database with categories
- IRDAI guideline alignment
- DPDP Act implementation
- Approval workflow automation
- Team role management

---

**Version**: 2.0 | **Last Updated**: December 31, 2025 | **Status**: ✅ Complete
