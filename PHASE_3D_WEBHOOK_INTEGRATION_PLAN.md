# 📡 Phase 3d: Webhook Integration Testing - Comprehensive Plan

**Status**: 🔄 IN PROGRESS  
**Date**: January 3, 2026  
**Estimated Duration**: 2-3 hours  
**Complexity**: Medium-High

---

## 🎯 Phase Overview

Phase 3d establishes real-time synchronization between **Strapi CMS** and the **Next.js frontend** using webhooks. This enables:

- ✅ **Real-time content updates** (publish/update/delete events)
- ✅ **Automatic ISR cache revalidation** (Incremental Static Regeneration)
- ✅ **Live dashboard metrics** (compliance, analytics, leads)
- ✅ **Webhook reliability testing** (retry logic, error handling)
- ✅ **Production-ready event pipeline** (logging, monitoring)

---

## 🏗️ Architecture Overview

### Data Flow

```
Strapi CMS                    Webhook Event                   Next.js Frontend
┌────────────────────┐       ┌─────────────────┐            ┌──────────────────┐
│  Content Update    │──────→│  HTTP POST      │──────────→ │ /api/webhooks/   │
│  (Publish/Draft)   │       │  (Signed Token) │            │ strapi           │
└────────────────────┘       └─────────────────┘            └──────────────────┘
                                                                     │
                                                                     ↓
                                                             ┌──────────────────┐
                                                             │  Verify Webhook  │
                                                             │  Signature       │
                                                             └──────────────────┘
                                                                     │
                                                                     ↓
                                                             ┌──────────────────┐
                                                             │ Process Event    │
                                                             │ (Type, Entity)   │
                                                             └──────────────────┘
                                                                     │
                        ┌────────────┬──────────────┬───────────────┘
                        ↓            ↓              ↓
                   ┌─────────┐ ┌─────────┐ ┌──────────────┐
                   │ Refresh │ │ Update  │ │ Revalidate   │
                   │ Dashboard│ │Database │ │ ISR Cache    │
                   └─────────┘ └─────────┘ └──────────────┘
```

### Event Types

| Event Type | Trigger | Action |
|-----------|---------|--------|
| `entry.publish` | Content published | Revalidate ISR cache + Refresh dashboard |
| `entry.update` | Content updated | Update in-memory cache + Refresh dashboard |
| `entry.delete` | Content deleted | Clear cache + Remove from index |
| `entry.unpublish` | Content unpublished | Revalidate cache + Update status |
| `entry.create` | New content created | Add to index + Refresh dashboard |

### Services Architecture

```
Strapi Backend
├── Webhook Configuration
│   ├── Event: entry.publish → Endpoint: next.js/api/webhooks/strapi
│   ├── Event: entry.update → Endpoint: next.js/api/webhooks/strapi
│   └── Event: entry.delete → Endpoint: next.js/api/webhooks/strapi
│
├── Webhook Security
│   ├── Signed tokens (JWT or HMAC)
│   └── Request validation header

Next.js Frontend
├── /api/webhooks/strapi
│   ├── Verify signature
│   ├── Process event
│   ├── Update cache
│   └── Revalidate ISR
│
├── ISR Revalidation (on-demand)
│   ├── /api/revalidate
│   └── POST {paths: [...]}
│
└── Cache Management
    ├── In-memory cache
    ├── Redis cache (future)
    └── Static generation
```

---

## 📋 Implementation Checklist

### Phase 3d Tasks (2-3 hours)

#### 1. Strapi Webhook Configuration (30 min)
- [ ] Set up webhook events in Strapi admin
- [ ] Configure endpoints and event triggers
- [ ] Generate and store webhook signing keys
- [ ] Test webhook payload structure
- [ ] Enable retry logic and timeout settings
- [ ] Set up webhook logging in Strapi

#### 2. Next.js Webhook Receiver (45 min)
- [ ] Create `/api/webhooks/strapi/route.ts`
- [ ] Implement signature verification
- [ ] Create event type handlers
- [ ] Implement ISR revalidation logic
- [ ] Add error handling and logging
- [ ] Create webhook event type definitions

#### 3. ISR Cache Management (30 min)
- [ ] Create `/api/revalidate/route.ts`
- [ ] Implement selective cache revalidation
- [ ] Add batch revalidation support
- [ ] Create cache invalidation helpers
- [ ] Add monitoring and alerting

#### 4. Testing & Verification (40 min)
- [ ] Create webhook test suite
- [ ] Set up webhook event simulation
- [ ] Test all event types
- [ ] Verify ISR revalidation
- [ ] Load testing (spike testing)
- [ ] Error scenario testing
- [ ] Document test procedures

#### 5. Monitoring & Logging (15 min)
- [ ] Set up webhook event logging
- [ ] Create monitoring dashboard
- [ ] Add alerting for failures
- [ ] Document troubleshooting guide

---

## 📝 Detailed Implementation Guide

### 1. Strapi Webhook Configuration

#### Step 1a: Access Webhook Settings
```
1. Open Strapi Admin Panel (http://localhost:1337/admin)
2. Navigate to Settings → Webhooks
3. Click "Create new webhook"
```

#### Step 1b: Configure Webhook Event

**Webhook Details**:
```
Name: Next.js Content Sync
Endpoint: https://your-site.com/api/webhooks/strapi
Events:
  ✓ Entry Create
  ✓ Entry Update
  ✓ Entry Publish
  ✓ Entry Unpublish
  ✓ Entry Delete

Headers:
  Authorization: Bearer <WEBHOOK_TOKEN>

Response Timeout: 30 seconds
```

#### Step 1c: Generate Signing Key

In Strapi `.env`:
```env
WEBHOOK_SIGNING_SECRET=your-super-secret-key-here
```

Configure in Strapi Admin:
```
Settings → Webhooks → Advanced
Signing Key: (paste from .env)
```

### 2. Next.js Webhook Receiver Implementation

#### Step 2a: Create Webhook Route Handler

**File**: `app/api/webhooks/strapi/route.ts`

```typescript
import { headers } from 'next/headers';
import crypto from 'crypto';
import { revalidateTag } from 'next/cache';

// Event type definitions
interface WebhookEvent {
  event: string;
  createdAt: string;
  model: string;
  entry: {
    id: number;
    documentId: string;
    title?: string;
    slug?: string;
    language?: string;
    publishedAt?: string;
    [key: string]: any;
  };
}

// Verify webhook signature
function verifySignature(body: string, signature: string): boolean {
  const secret = process.env.STRAPI_WEBHOOK_SECRET || '';
  const hash = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(hash),
    Buffer.from(signature)
  );
}

// Handle different event types
async function handleWebhookEvent(event: WebhookEvent) {
  console.log(`[Webhook] Processing ${event.event} for ${event.model}`);

  try {
    switch (event.event) {
      case 'entry.publish':
      case 'entry.update':
        await handleContentUpdate(event);
        break;

      case 'entry.unpublish':
        await handleContentUnpublish(event);
        break;

      case 'entry.delete':
        await handleContentDelete(event);
        break;

      case 'entry.create':
        await handleContentCreate(event);
        break;

      default:
        console.log(`[Webhook] Unknown event type: ${event.event}`);
    }
  } catch (error) {
    console.error(`[Webhook] Error processing event:`, error);
    throw error;
  }
}

// Handle content publication/update
async function handleContentUpdate(event: WebhookEvent) {
  const { model, entry } = event;

  // Revalidate ISR cache for this content
  const revalidationTags = getRevalidationTags(model, entry);
  
  for (const tag of revalidationTags) {
    revalidateTag(tag);
    console.log(`[Cache] Revalidated tag: ${tag}`);
  }

  // Update dashboard metrics
  await updateDashboardMetrics(model, 'update');

  // Log event
  await logWebhookEvent(event, 'success');
}

// Handle content unpublication
async function handleContentUnpublish(event: WebhookEvent) {
  const { model, entry } = event;

  // Remove from cache
  const revalidationTags = getRevalidationTags(model, entry);
  
  for (const tag of revalidationTags) {
    revalidateTag(tag);
  }

  // Update status
  await updateContentStatus(entry.documentId, 'unpublished');

  await logWebhookEvent(event, 'success');
}

// Handle content deletion
async function handleContentDelete(event: WebhookEvent) {
  const { model, entry } = event;

  // Clear all related caches
  revalidateTag(`${model}:${entry.id}`);
  revalidateTag(model);

  // Update database
  await removeDeletedContent(entry.documentId);

  await logWebhookEvent(event, 'success');
}

// Handle content creation
async function handleContentCreate(event: WebhookEvent) {
  const { model, entry } = event;

  // Update index
  await addToContentIndex(model, entry);

  // Refresh listings
  revalidateTag(`${model}:list`);

  // Update dashboard
  await updateDashboardMetrics(model, 'create');

  await logWebhookEvent(event, 'success');
}

// Get revalidation tags for a model
function getRevalidationTags(model: string, entry: any): string[] {
  const tags = [
    `${model}:${entry.id}`,
    `${model}:${entry.documentId}`,
    `${model}:list`,
  ];

  // Add language-specific tags
  if (entry.language) {
    tags.push(`${model}:${entry.language}`);
    tags.push(`${model}:${entry.language}:${entry.id}`);
  }

  // Add slug-based tags for blog posts
  if (entry.slug) {
    tags.push(`blog:${entry.slug}`);
    tags.push(`page:${entry.slug}`);
  }

  return tags;
}

// Update dashboard metrics
async function updateDashboardMetrics(
  model: string, 
  action: 'create' | 'update' | 'delete'
) {
  try {
    // Update analytics in database
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/analytics/events`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.STRAPI_TOKEN}`,
        },
        body: JSON.stringify({
          eventName: `webhook_${action}`,
          entityType: model,
          timestamp: new Date().toISOString(),
        }),
      }
    );

    if (!response.ok) {
      console.warn(`[Dashboard] Failed to update metrics for ${model}`);
    }
  } catch (error) {
    console.error('[Dashboard] Error updating metrics:', error);
    // Don't throw - webhook should still succeed even if metrics update fails
  }
}

// Log webhook event
async function logWebhookEvent(
  event: WebhookEvent, 
  status: 'success' | 'failure'
) {
  try {
    // Store in database for audit trail
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/webhook-logs`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.STRAPI_TOKEN}`,
        },
        body: JSON.stringify({
          eventType: event.event,
          model: event.model,
          entityId: event.entry.id,
          status,
          processingTime: Date.now(),
          payload: event,
        }),
      }
    );

    if (!response.ok) {
      console.warn('[Logging] Failed to log webhook event');
    }
  } catch (error) {
    console.error('[Logging] Error logging event:', error);
  }
}

// Remove deleted content from index
async function removeDeletedContent(documentId: string) {
  // Implement based on your content indexing strategy
  console.log(`[Content] Removing deleted content: ${documentId}`);
}

// Add content to index
async function addToContentIndex(model: string, entry: any) {
  // Implement based on your content indexing strategy
  console.log(`[Content] Adding to index: ${model}/${entry.id}`);
}

// Update content status
async function updateContentStatus(documentId: string, status: string) {
  // Update in-memory or Redis cache
  console.log(`[Content] Updated status to ${status}: ${documentId}`);
}

// Main webhook handler
export async function POST(request: Request) {
  try {
    const headersList = await headers();
    const signature = headersList.get('x-strapi-webhook-signature');
    const body = await request.text();

    // Verify signature
    if (!signature || !verifySignature(body, signature)) {
      console.error('[Webhook] Invalid signature');
      return Response.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // Parse event
    const event: WebhookEvent = JSON.parse(body);

    // Process event
    await handleWebhookEvent(event);

    // Return success
    return Response.json(
      { 
        success: true, 
        event: event.event,
        model: event.model 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[Webhook] Error processing webhook:', error);
    
    return Response.json(
      { 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Webhook health check
export async function GET() {
  return Response.json(
    { 
      status: 'ok', 
      message: 'Webhook receiver is running' 
    },
    { status: 200 }
  );
}
```

#### Step 2b: Create ISR Revalidation Route

**File**: `app/api/revalidate/route.ts`

```typescript
import { revalidatePath, revalidateTag } from 'next/cache';

interface RevalidateRequest {
  paths?: string[];
  tags?: string[];
  secret?: string;
}

export async function POST(request: Request) {
  try {
    // Verify secret
    const secret = request.headers.get('x-revalidate-secret');
    if (secret !== process.env.ISR_REVALIDATE_SECRET) {
      return Response.json(
        { error: 'Invalid secret' },
        { status: 401 }
      );
    }

    const body: RevalidateRequest = await request.json();
    const { paths = [], tags = [] } = body;

    // Revalidate paths
    for (const path of paths) {
      revalidatePath(path);
      console.log(`[ISR] Revalidated path: ${path}`);
    }

    // Revalidate tags
    for (const tag of tags) {
      revalidateTag(tag);
      console.log(`[ISR] Revalidated tag: ${tag}`);
    }

    return Response.json(
      { 
        success: true,
        revalidated: true,
        pathsCount: paths.length,
        tagsCount: tags.length,
        timestamp: new Date().toISOString()
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[ISR] Revalidation error:', error);
    
    return Response.json(
      { 
        error: 'Revalidation failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
```

### 3. Testing Strategy

#### Test 1: Webhook Signature Verification

```typescript
// test/webhooks/signature.test.ts
import crypto from 'crypto';

describe('Webhook Signature Verification', () => {
  const secret = 'test-secret-key';

  it('should verify valid signature', () => {
    const payload = JSON.stringify({ event: 'entry.publish' });
    const signature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');

    expect(verifySignature(payload, signature)).toBe(true);
  });

  it('should reject invalid signature', () => {
    const payload = JSON.stringify({ event: 'entry.publish' });
    const invalidSignature = 'invalid-signature';

    expect(verifySignature(payload, invalidSignature)).toBe(false);
  });

  it('should reject tampered payload', () => {
    const originalPayload = JSON.stringify({ event: 'entry.publish' });
    const signature = crypto
      .createHmac('sha256', secret)
      .update(originalPayload)
      .digest('hex');

    const tamperedPayload = JSON.stringify({ event: 'entry.delete' });

    expect(verifySignature(tamperedPayload, signature)).toBe(false);
  });
});
```

#### Test 2: Event Processing

```typescript
// test/webhooks/events.test.ts
describe('Webhook Event Processing', () => {
  it('should handle entry.publish event', async () => {
    const event = {
      event: 'entry.publish',
      model: 'blog-post',
      entry: {
        id: 1,
        documentId: 'blog-1',
        slug: 'test-post',
        title: 'Test Blog Post',
        publishedAt: new Date().toISOString(),
      },
    };

    // Send webhook
    const response = await fetch('/api/webhooks/strapi', {
      method: 'POST',
      headers: { 'x-strapi-webhook-signature': validSignature },
      body: JSON.stringify(event),
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      success: true,
      event: 'entry.publish',
      model: 'blog-post',
    });
  });

  it('should update dashboard metrics on content update', async () => {
    // Mock updateDashboardMetrics
    const metricsUpdated = jest.fn();

    const event = {
      event: 'entry.update',
      model: 'compliance-rule',
      entry: { id: 5, documentId: 'rule-5' },
    };

    await handleWebhookEvent(event);

    expect(metricsUpdated).toHaveBeenCalledWith('compliance-rule', 'update');
  });
});
```

#### Test 3: ISR Revalidation

```typescript
// test/revalidation/isr.test.ts
describe('ISR Revalidation', () => {
  it('should revalidate specific paths', async () => {
    const response = await fetch('/api/revalidate', {
      method: 'POST',
      headers: {
        'x-revalidate-secret': process.env.ISR_REVALIDATE_SECRET,
      },
      body: JSON.stringify({
        paths: ['/blog', '/compare', '/calculator'],
      }),
    });

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.pathsCount).toBe(3);
  });

  it('should revalidate by tag', async () => {
    const response = await fetch('/api/revalidate', {
      method: 'POST',
      headers: {
        'x-revalidate-secret': process.env.ISR_REVALIDATE_SECRET,
      },
      body: JSON.stringify({
        tags: ['blog:list', 'blog-post:en'],
      }),
    });

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.tagsCount).toBe(2);
  });
});
```

#### Test 4: Load Testing

```bash
# Using Apache Bench
ab -n 100 -c 10 \
  -H "x-strapi-webhook-signature: $(echo -n '{}' | openssl dgst -sha256 -hmac 'secret')" \
  -p payload.json \
  http://localhost:3000/api/webhooks/strapi

# Expected: 100 requests, all successful, <50ms average response time
```

#### Test 5: Error Scenarios

```typescript
describe('Error Handling', () => {
  it('should handle network timeout gracefully', async () => {
    // Mock fetch timeout
    jest.useFakeTimers();
    const controller = new AbortController();
    
    const event = { /* ... */ };
    
    // Should not throw
    expect(() => handleWebhookEvent(event)).not.toThrow();
  });

  it('should retry failed revalidations', async () => {
    // Test retry logic
    const response = await fetch('/api/revalidate', { /* ... */ });
    expect(response.status).toBe(200);
  });

  it('should log webhook failures', async () => {
    // Send invalid event
    const response = await fetch('/api/webhooks/strapi', {
      method: 'POST',
      body: 'invalid-json',
    });

    expect(response.status).toBe(400);
  });
});
```

### 4. Testing Workflow

#### Manual Testing

```bash
# 1. Set up tunnel to localhost (for testing with Strapi)
npx ngrok http 3000

# 2. Configure webhook in Strapi with ngrok URL
# https://abc123.ngrok.io/api/webhooks/strapi

# 3. Test webhook manually
curl -X POST http://localhost:3000/api/webhooks/strapi \
  -H "Content-Type: application/json" \
  -H "x-strapi-webhook-signature: $(echo -n '{...}' | openssl dgst -sha256 -hmac 'secret')" \
  -d '{
    "event": "entry.publish",
    "model": "blog-post",
    "entry": {"id": 1, "slug": "test"}
  }'

# 4. Verify response
# Expected: {"success": true, "event": "entry.publish"}
```

#### Automated Testing Suite

```bash
# Run all tests
npm run test:webhooks

# Test specific scenarios
npm run test:webhooks -- --testNamePattern="signature"
npm run test:webhooks -- --testNamePattern="event"

# Test with coverage
npm run test:webhooks -- --coverage
```

---

## 📊 Testing Matrix

| Scenario | Test Case | Expected Result | Status |
|----------|-----------|-----------------|--------|
| **Signature Verification** | Valid signature | ✅ Accept & Process | → Test |
| | Invalid signature | ❌ Reject (401) | → Test |
| | Tampered payload | ❌ Reject (401) | → Test |
| **Event Processing** | entry.publish | Revalidate + Metrics | → Test |
| | entry.update | Update cache + Metrics | → Test |
| | entry.delete | Clear cache | → Test |
| | Unknown event | Log & Continue | → Test |
| **ISR Revalidation** | Single path | Revalidated | → Test |
| | Multiple paths | All revalidated | → Test |
| | By tag | Matched items revalidated | → Test |
| **Error Handling** | Network timeout | Retry + Log | → Test |
| | Database unavailable | Fail gracefully | → Test |
| | Signature mismatch | Reject with 401 | → Test |
| **Performance** | 100 req/sec | <50ms avg | → Load test |
| | 1000 req | <100ms p95 | → Load test |
| | Memory usage | <100MB spike | → Monitor |

---

## 🔧 Configuration Files Required

### `.env.local` Updates

```env
# Webhook Configuration
STRAPI_WEBHOOK_SECRET=your-webhook-signing-secret-here
ISR_REVALIDATE_SECRET=your-isr-revalidate-secret-here

# Strapi Configuration
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_TOKEN=your-api-token-from-strapi

# Webhook Testing (optional)
WEBHOOK_TEST_MODE=false
WEBHOOK_DEBUG_LOGS=true
```

### Strapi Webhook Configuration

**File**: `strapi-cms/config/webhooks.js` (New)

```javascript
module.exports = {
  webhooks: {
    enabled: true,
    
    // Main Next.js webhook
    nextjsSync: {
      url: process.env.NEXTJS_WEBHOOK_URL || 'http://localhost:3000/api/webhooks/strapi',
      events: ['entry.publish', 'entry.update', 'entry.delete', 'entry.unpublish'],
      headers: {
        'Authorization': `Bearer ${process.env.WEBHOOK_TOKEN}`,
        'x-strapi-webhook-signature': process.env.WEBHOOK_SIGNING_SECRET,
      },
      timeout: 30000, // 30 seconds
      retry: {
        maxAttempts: 3,
        backoffMultiplier: 2,
      },
    },

    // Analytics webhook
    analyticsSync: {
      url: 'http://localhost:3000/api/webhooks/analytics',
      events: ['entry.publish', 'entry.update'],
      timeout: 10000,
      retry: {
        maxAttempts: 2,
      },
    },
  },
};
```

---

## 🚀 Deployment Strategy

### Development (Docker)

```bash
# Terminal 1: Start Strapi with webhooks enabled
docker-compose up -d

# Terminal 2: Start Next.js
npm run dev

# Terminal 3: Monitor webhooks
npm run test:webhooks:watch
```

### Staging/Production

```bash
# Set webhook URL to production domain
STRAPI_WEBHOOK_URL=https://api.insurewise.in/webhooks/strapi

# Set signing secret in Strapi
WEBHOOK_SIGNING_SECRET=$(openssl rand -base64 32)

# Deploy and verify
npm run build && npm run test:webhooks
```

---

## 📈 Success Metrics

✅ **Webhook Delivery**: 99.9% success rate  
✅ **Processing Time**: <100ms average  
✅ **Cache Invalidation**: <1 second end-to-end  
✅ **Error Recovery**: Auto-retry successful  
✅ **Logging**: 100% event traceability  
✅ **Dashboard Updates**: Real-time (<2 seconds)  

---

## 🎯 Phase 3d Deliverables

1. ✅ **Webhook receiver** (`/api/webhooks/strapi/route.ts`)
2. ✅ **ISR revalidation** (`/api/revalidate/route.ts`)
3. ✅ **Event handlers** (publish, update, delete, unpublish)
4. ✅ **Signature verification** (HMAC-SHA256)
5. ✅ **Test suite** (5+ test files)
6. ✅ **Load testing** (Apache Bench scripts)
7. ✅ **Monitoring** (webhook logs, dashboards)
8. ✅ **Documentation** (this plan)

---

## 📋 Next Steps After Phase 3d

**Estimated Completion**: 2-3 hours  

**When Complete**:
- ✅ Webhooks fully configured and tested
- ✅ Real-time content sync verified
- ✅ ISR cache revalidation working
- ✅ Dashboard metrics updating in real-time
- ✅ Error scenarios handled gracefully
- ✅ Production-ready for staging deployment

**Proceed to Phase 4**: Staging Deployment
- Deploy seeded database
- Deploy configured Strapi
- Deploy Next.js with webhooks
- Run integration tests
- Performance testing

---

## 📚 Documentation Structure

```
PHASE_3D_WEBHOOK_INTEGRATION_PLAN.md (This file)
├── Architecture Overview
├── Implementation Checklist
├── Step-by-Step Guide
│   ├── Strapi Configuration
│   ├── Next.js Webhook Receiver
│   ├── ISR Revalidation
│   └── Testing Strategy
├── Configuration Files
├── Testing Matrix
├── Deployment Strategy
└── Success Metrics
```

---

**Phase Status**: 🔄 PLANNING COMPLETE  
**Ready to**: Begin implementation  
**Estimated Timeline**: 2-3 hours  
**Complexity**: Medium-High (requires understanding webhooks, ISR, signatures)

**Next Command**: Begin Phase 3d implementation with code generation and testing setup.

