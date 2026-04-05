# Plan Architecture: Entitlements, Feature Registry & Metering

This document describes the plan management system used in Doerfy. It is intended as a reference for adopting teams (e.g., BigTopa) who want to implement a compatible plan/entitlement solution.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Database Schema](#database-schema)
3. [Feature Registry](#feature-registry)
4. [Plans & Pricing](#plans--pricing)
5. [Subscriptions](#subscriptions)
6. [Entitlement Engine](#entitlement-engine)
7. [Metering: Quota vs. Usage](#metering-quota-vs-usage)
8. [Section Gating](#section-gating)
9. [Admin Overrides](#admin-overrides)
10. [GraphQL API Surface](#graphql-api-surface)
11. [Frontend Integration](#frontend-integration)
12. [Adapting for BigTopa](#adapting-for-bigtopa)

---

## Architecture Overview

The system is built on five core concepts:

```
Feature Registry
      │
      ▼
  Plan Features ──────────── Plans ──── Plan Prices
  (limit_value)                │
                               ▼
                         Subscriptions ──── feature_usage (period bucket)
                               │
                               ▼
                    Subscription Overrides (admin grants/revokes)
                               │
                               ▼
                      Entitlement Engine
                      (checkAccess / trackUsage)
                               │
                     ┌─────────┴─────────┐
                     ▼                   ▼
               Frontend cache        API middleware
              (getMyFeatureAccess)   (per-request check)
```

**Key design decisions:**

- **All feature definitions live in the database** — no hard-coded feature lists per plan in application code.
- **Hierarchical features** — a parent module must be enabled before any child feature or capability can be accessed.
- **Two metering modes** — `quota` counts live rows in data tables; `usage` maintains a period-based counter.
- **Section gating** — plans control UI behavior (`show`, `lock`, `hide`) independently of access logic.
- **Admin overrides** — per-subscription grants, revokes, and limit changes without touching plan definitions.

---

## Database Schema

### `features` — the feature registry

```prisma
model features {
  id             String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  key            String    @unique          // e.g., "mod_tasks", "tasks", "task_view_funnel"
  name           String
  description    String?
  level          String    @default("feature") @db.VarChar(20)
  // "module"     → top-level product area (controls sidebar + route access)
  // "feature"    → specific capability within a module
  // "capability" → fine-grained sub-feature within a feature
  data_type      String    @default("boolean") @db.VarChar(20)
  // "boolean"    → on/off
  // "metered"    → has a numeric limit (checked via meter_type)
  meter_type     String?   @db.VarChar(20)
  // "quota"      → live COUNT from data tables (e.g., number of tasks)
  // "usage"      → period-based counter in feature_usage table (e.g., AI credits)
  // null         → only valid for boolean features
  parent_key     String?   @db.VarChar(100) // self-referential: parent must be enabled for child access
  section        String?   @db.VarChar(20)  // UI grouping: "views", "features", "types"
  audience       String    @default("all") @db.VarChar(20)
  // "all", "personal", "business"
  default_limit  Int?                        // fallback limit when plan doesn't specify one
  category       String?   @db.VarChar(50)  // "core", "services", "collaboration"
  display_order  Int       @default(0)
  is_active      Boolean   @default(true)
  created_at     DateTime? @default(now()) @db.Timestamptz(6)
  updated_at     DateTime? @default(now()) @db.Timestamptz(6)

  plan_features  plan_features[]
  feature_usage  feature_usage[]

  @@index([category])
  @@index([is_active])
  @@index([parent_key])
  @@index([level])
}
```

### `plans` — subscription tiers

```prisma
model plans {
  id                String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  key               String    @unique          // "free", "pro", "enterprise"
  name              String
  description       String?
  tier_order        Int       @default(0)       // 0=free, 1=pro, 2=enterprise
  status            String    @default("draft") @db.VarChar(20) // draft, active, archived
  is_per_seat       Boolean   @default(false)
  scope             String    @default("personal") @db.VarChar(20) // "personal", "pro", "team"
  trial_days        Int       @default(14)
  inherits_from     String?   @db.Uuid          // higher tiers inherit lower tier features
  stripe_product_id String?
  section_gating    Json?     @default("{}")
  // Shape: { "feature_key": "lock" | "hide" }
  // Controls UI behavior for features the current plan doesn't fully include
  created_at        DateTime? @default(now()) @db.Timestamptz(6)
  updated_at        DateTime? @default(now()) @db.Timestamptz(6)

  parent_plan       plans?    @relation("plan_inheritance", fields: [inherits_from], references: [id])
  child_plans       plans[]   @relation("plan_inheritance")
  prices            plan_prices[]
  plan_features     plan_features[]
  subscriptions     subscriptions[]
}
```

### `plan_prices` — billing intervals per plan

```prisma
model plan_prices {
  id               String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  plan_id          String    @db.Uuid
  billing_interval String    @db.VarChar(20) // "monthly", "yearly", "lifetime"
  amount           Decimal   @db.Decimal(10, 2)
  currency         String    @default("usd") @db.VarChar(3)
  per_unit         Boolean   @default(false)  // true = multiply by seat_count
  stripe_price_id  String?
  is_active        Boolean   @default(true)
  created_at       DateTime? @default(now()) @db.Timestamptz(6)

  plan             plans     @relation(fields: [plan_id], references: [id], onDelete: Cascade)

  @@unique([plan_id, billing_interval])
}
```

### `plan_features` — feature-to-plan mapping

```prisma
model plan_features {
  id          String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  plan_id     String    @db.Uuid
  feature_id  String    @db.Uuid
  included    Boolean   @default(true)   // false = in plan listing but not actually enabled
  limit_value Int?                       // null = unlimited; number = capped at this value
  highlight   Boolean   @default(false)  // show prominently in pricing table

  plan        plans     @relation(fields: [plan_id], references: [id], onDelete: Cascade)
  feature     features  @relation(fields: [feature_id], references: [id], onDelete: Cascade)

  @@unique([plan_id, feature_id])
}
```

### `subscriptions` — active user/tenant subscriptions

```prisma
model subscriptions {
  id                     String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  tenant_id              String?   @db.Uuid     // null for personal (non-org) plans
  user_id                String    @db.Uuid      // billing owner
  plan_id                String    @db.Uuid
  status                 String    @default("active") @db.VarChar(20)
  // "active", "trialing", "past_due", "canceled", "unpaid"
  seat_count             Int       @default(1)
  billing_interval       String    @db.VarChar(20)
  current_period_start   DateTime  @db.Timestamptz(6)
  current_period_end     DateTime  @db.Timestamptz(6)
  cancel_at_period_end   Boolean   @default(false)
  stripe_subscription_id String?
  stripe_customer_id     String?
  trial_end              DateTime? @db.Timestamptz(6)
  created_at             DateTime? @default(now()) @db.Timestamptz(6)
  updated_at             DateTime? @default(now()) @db.Timestamptz(6)

  plan                   plans          @relation(fields: [plan_id], references: [id])
  overrides              subscription_overrides[]
  usage                  feature_usage[]

  @@index([user_id])
  @@index([tenant_id])
  @@index([status])
  @@index([stripe_subscription_id])
}
```

### `subscription_overrides` — per-subscription admin adjustments

```prisma
model subscription_overrides {
  id              String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  subscription_id String    @db.Uuid
  feature_id      String    @db.Uuid
  override_type   String    @db.VarChar(20)
  // "grant"        → enable a feature not in the plan
  // "revoke"       → disable a feature that is in the plan
  // "limit_change" → override the limit value for a metered feature
  limit_value     Int?      // used when override_type = "limit_change"
  reason          String?   // admin audit note
  expires_at      DateTime? @db.Timestamptz(6) // optional: auto-expire the override
  created_by      String    @db.Uuid
  created_at      DateTime? @default(now()) @db.Timestamptz(6)

  subscription    subscriptions @relation(fields: [subscription_id], references: [id], onDelete: Cascade)

  @@index([subscription_id])
}
```

### `feature_usage` — period-based usage counters

```prisma
model feature_usage {
  id              String    @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  subscription_id String    @db.Uuid
  feature_id      String    @db.Uuid
  period_start    DateTime  @db.Timestamptz(6)
  period_end      DateTime  @db.Timestamptz(6)
  usage_count     Int       @default(0)
  created_at      DateTime? @default(now()) @db.Timestamptz(6)
  updated_at      DateTime? @default(now()) @db.Timestamptz(6)

  subscription    subscriptions @relation(fields: [subscription_id], references: [id], onDelete: Cascade)
  feature         features      @relation(fields: [feature_id], references: [id])

  @@unique([subscription_id, feature_id, period_start])
  @@index([subscription_id])
  @@index([feature_id])
}
```

---

## Feature Registry

The feature registry is the single source of truth for what capabilities exist in the product. Features form a hierarchy:

```
module (level: "module")
├── feature (level: "feature")
│   └── capability (level: "capability")
```

**Example hierarchy:**

```
mod_tasks  [module, boolean]
├── task_view_funnel   [feature, boolean]
├── task_view_list     [feature, boolean]
├── task_view_calendar [feature, boolean]
└── tasks              [feature, metered, quota=50]

theme_builder  [feature, boolean]
├── tb_wheel_of_life   [capability, boolean, audience=personal]
├── tb_goals_habits    [capability, metered, quota=10, audience=personal]
├── tb_wheel_of_focus  [capability, boolean, audience=business]
└── tb_okrs            [capability, metered, quota=10, audience=business]
```

**Access cascade:** if `mod_tasks` is not in a plan, all of its children are automatically inaccessible — no need to enumerate each child feature as blocked.

### Frontend feature key constants

Define a constants file for type-safe feature key usage throughout the app:

```typescript
// featureKeys.ts
export const FEATURE_KEYS = {
  // Modules
  MOD_TASKS:    "mod_tasks",
  MOD_STORIES:  "mod_stories",
  MOD_NOTES:    "mod_notes",
  MOD_CONTENT:  "mod_content",
  MOD_CANVAS:   "mod_canvas",
  MOD_SPACES:   "mod_spaces",

  // Task views
  TASK_VIEW_FUNNEL:    "task_view_funnel",
  TASK_VIEW_LIST:      "task_view_list",
  TASK_VIEW_TABLE:     "task_view_table",
  TASK_VIEW_CALENDAR:  "task_view_calendar",

  // Metered quotas
  TASKS_QUOTA:        "tasks",
  NOTES_QUOTA:        "notes",
  CONTENT_ITEMS_QUOTA: "content_items",

  // Services (usage-metered)
  AI_CREDITS:  "ai_credits",
  API_ACCESS:  "api_access",

  // Collaboration
  TEAM_MEMBERS:  "team_members",
  COLLABORATORS: "collaborators",
} as const;

export type FeatureKey = (typeof FEATURE_KEYS)[keyof typeof FEATURE_KEYS];
```

---

## Plans & Pricing

### Plan structure

| Field | Description |
|-------|-------------|
| `key` | Machine-readable identifier: `"free"`, `"pro"`, `"team"` |
| `tier_order` | Numeric sort order: 0=free, 1=pro, 2=enterprise |
| `scope` | `"personal"` (individual) or `"team"` (org-level) |
| `inherits_from` | The plan ID whose features are automatically included |
| `is_per_seat` | Whether price is multiplied by `seat_count` |
| `trial_days` | How many days before billing starts for new subscriptions |
| `section_gating` | JSON map of feature key → UI behavior for locked features |

### Plan inheritance

A plan can inherit all features from a lower-tier plan via `inherits_from`. This prevents needing to duplicate feature assignments across tiers:

```
Free plan       → 5 features included
Pro plan        → inherits Free + 12 additional features
Enterprise plan → inherits Pro + 6 additional features
```

The entitlement engine walks the inheritance chain automatically.

### Creating a plan (GraphQL mutation)

```typescript
// Resolver
@Mutation(() => Plan)
@UseMiddleware(jwtAuthorizer, adminAuthorizer)
async createPlan(
  @Arg("input", () => CreatePlanInput) input: CreatePlanInput,
): Promise<Plan> {
  const data = await prisma.plans.create({
    data: {
      key: input.key,
      name: input.name,
      tier_order: input.tierOrder ?? 0,
      is_per_seat: input.isPerSeat ?? false,
      scope: input.scope ?? "personal",
      trial_days: input.trialDays ?? 14,
      inherits_from: input.inheritsFrom,
    },
  });
  return this.mapPlan(data);
}
```

### Assigning features to a plan (replace-all transaction)

```typescript
@Mutation(() => [PlanFeature])
@UseMiddleware(jwtAuthorizer, adminAuthorizer)
async setPlanFeatures(
  @Arg("planId", () => ID) planId: string,
  @Arg("features", () => [SetPlanFeatureInput]) features: SetPlanFeatureInput[],
): Promise<PlanFeature[]> {
  await prisma.$transaction(async (tx) => {
    await tx.plan_features.deleteMany({ where: { plan_id: planId } });
    await tx.plan_features.createMany({
      data: features.map((f) => ({
        plan_id: planId,
        feature_id: f.featureId,
        included: f.included ?? true,
        limit_value: f.limitValue,       // null = unlimited
        highlight: f.highlight ?? false,
      })),
    });
  });

  return prisma.plan_features.findMany({
    where: { plan_id: planId },
    include: { feature: true },
    orderBy: { feature: { display_order: "asc" } },
  });
}
```

---

## Subscriptions

A subscription links a user (and optionally a tenant/org) to a plan. The `status` field drives access degradation.

### Degradation state machine

| Status | Effective Access |
|--------|-----------------|
| `active` | Full |
| `trialing` | Full (until `trial_end`) |
| `past_due` | Full for 7-day grace period, then `read_only` |
| `canceled` | Falls back to free plan features |
| `unpaid` | `read_only` |
| *(no subscription)* | Free plan features only |

```typescript
type EffectiveAccessLevel = "full" | "read_only" | "free";

function getEffectiveAccess(subscription: {
  status: string;
  current_period_end?: Date | null;
  trial_end?: Date | null;
}): EffectiveAccessLevel {
  switch (subscription.status) {
    case "active":
      return "full";

    case "trialing": {
      if (subscription.trial_end && new Date() > new Date(subscription.trial_end)) {
        return "free"; // trial expired
      }
      return "full";
    }

    case "past_due": {
      const periodEnd = subscription.current_period_end
        ? new Date(subscription.current_period_end)
        : new Date();
      const graceEnd = new Date(periodEnd.getTime() + 7 * 24 * 60 * 60 * 1000);
      return new Date() <= graceEnd ? "full" : "read_only";
    }

    case "canceled":
      return "free";

    case "unpaid":
      return "read_only";

    default:
      return "free";
  }
}
```

---

## Entitlement Engine

The `EntitlementService` is the single point of truth for feature access decisions. It is called from GraphQL resolvers — never from the frontend directly.

### Access resolution order

For any `checkAccess(userId, featureKey)` call:

1. **Load feature** — if inactive or not found, deny immediately
2. **Load subscription** — personal or org-level, whichever applies
3. **Apply degradation** — determine effective access level from subscription status
4. **Walk parent chain** — every ancestor in the hierarchy must be enabled in the plan
5. **Check plan feature** — look up `plan_features` for the subscription's plan (and inherited plans)
6. **Check overrides** — apply any active `subscription_overrides` (grant/revoke/limit_change)
7. **Check meter** — for `metered` features, compare current usage/quota against limit

```typescript
async checkAccess(
  userId: string,
  featureKey: string,
  tenantId?: string | null,
): Promise<{
  hasAccess: boolean;
  limit: number | null;
  currentUsage: number;
  dataType: string;
  meterType: string | null;
  planName: string | null;
}> {
  const feature = await prisma.features.findUnique({ where: { key: featureKey } });
  if (!feature || !feature.is_active) {
    return { hasAccess: false, limit: null, currentUsage: 0, dataType: "boolean", meterType: null, planName: null };
  }

  const subscription = await this.getActiveSubscription(userId, tenantId);
  const effectiveAccess = subscription ? getEffectiveAccess(subscription) : null;
  const useFreePlan = !subscription || effectiveAccess === "free";

  if (useFreePlan) {
    return this.resolveFreePlanAccess(userId, feature, featureKey);
  }

  // Step 4: parent chain check
  const parentOk = await this.isParentChainAccessible(feature.parent_key, subscription);
  if (!parentOk) {
    return { hasAccess: false, limit: null, currentUsage: 0, dataType: feature.data_type, meterType: feature.meter_type, planName: subscription.plan?.name ?? null };
  }

  // Step 5: plan feature lookup (handles plan inheritance)
  const planFeature = await this.getPlanFeature(subscription.plan_id, feature.id);

  // Step 6: subscription override
  const override = await this.getActiveOverride(subscription.id, feature.id);

  let hasAccess = false;
  let limit: number | null = null;

  if (override) {
    if (override.override_type === "revoke") {
      hasAccess = false;
    } else {
      hasAccess = true;
      limit = override.limit_value;
    }
  } else if (planFeature) {
    hasAccess = planFeature.included;
    limit = planFeature.limit_value;
  }

  // Step 7: metered check
  let currentUsage = 0;
  if (hasAccess && limit !== null && feature.data_type === "metered") {
    currentUsage = feature.meter_type === "usage"
      ? await this.getCurrentUsage(subscription.id, feature.id)
      : await this.getQuotaCount(userId, feature.key);

    if (currentUsage >= limit) {
      hasAccess = false;
    }
  }

  return { hasAccess, limit, currentUsage, dataType: feature.data_type, meterType: feature.meter_type, planName: subscription.plan?.name ?? null };
}
```

### Batch access check for frontend caching

Load all features in one call at app startup and cache in a React context. Wrap each check in a per-feature timeout so one slow query can't block the UI:

```typescript
async getAllFeatureAccess(userId: string, tenantId?: string | null) {
  await this.preloadFeatures(); // warm the in-memory features cache
  const subscription = await this.getActiveSubscription(userId, tenantId);

  // Load section gating config for this plan
  let sectionGating: Record<string, string> = {};
  if (subscription?.plan_id) {
    const plan = await prisma.plans.findUnique({
      where: { id: subscription.plan_id },
      select: { section_gating: true },
    });
    sectionGating = (plan?.section_gating as Record<string, string>) ?? {};
  }

  const features = await prisma.features.findMany({
    where: { is_active: true },
    orderBy: [{ category: "asc" }, { level: "asc" }, { display_order: "asc" }],
  });

  const PER_FEATURE_TIMEOUT_MS = 5000;

  const results = await Promise.all(
    features.map(async (feature) => {
      try {
        const access = await Promise.race([
          this.checkAccess(userId, feature.key, tenantId),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error(`Timeout: ${feature.key}`)), PER_FEATURE_TIMEOUT_MS),
          ),
        ]);
        return {
          featureKey: feature.key,
          hasAccess: access.hasAccess,
          limit: access.limit,
          currentUsage: access.currentUsage,
          dataType: access.dataType,
          meterType: access.meterType,
          level: feature.level,
          parentKey: feature.parent_key,
          gatingBehavior: access.hasAccess ? "show" : (sectionGating[feature.key] ?? "hide"),
        };
      } catch {
        // Fail closed: deny on error
        return {
          featureKey: feature.key,
          hasAccess: false,
          limit: null,
          currentUsage: 0,
          dataType: feature.data_type,
          meterType: feature.meter_type,
          level: feature.level,
          parentKey: feature.parent_key,
          gatingBehavior: sectionGating[feature.key] ?? "hide",
        };
      }
    }),
  );

  this.clearCaches();
  return results;
}
```

### Per-request caching

The service maintains in-memory maps keyed per request to avoid repeated DB queries when checking many features at once:

```typescript
class EntitlementService {
  // Cleared after each batch operation (getAllFeatureAccess)
  private _subscriptionCache = new Map<string, CachedSubscription>();
  private _planFeatureCache = new Map<string, PlanFeatureCacheEntry | null>();
  private _overrideCache = new Map<string, CachedOverride>();
  private _featuresCache: Map<string, FeatureCacheEntry> | null = null;

  clearCaches(): void {
    this._subscriptionCache.clear();
    this._planFeatureCache.clear();
    this._overrideCache.clear();
    this._featuresCache = null;
  }
}
```

---

## Metering: Quota vs. Usage

### Quota (`meter_type: "quota"`)

Live count queried directly from data tables at access check time. No extra write path — reads are cheap.

**When to use:** item counts that already exist in your DB (tasks, documents, team members).

```typescript
private async getQuotaCount(userId: string, featureKey: string): Promise<number> {
  switch (featureKey) {
    case "tasks":
      return prisma.tasks.count({
        where: { assignee: userId, status: { not: "completed" } },
      });

    case "notes":
      return prisma.notes.count({ where: { author: userId } });

    case "team_members": {
      const org = await prisma.tenants.findFirst({ where: { owner_id: userId }, select: { id: true } });
      if (!org) return 0;
      return prisma.tenant_members.count({ where: { tenant_id: org.id, is_active: true } });
    }

    // Add one case per metered-quota feature key in your product
    default:
      return 0;
  }
}
```

> **Note for adopters:** This switch statement is the one hardcoded part of the system. Each new quota-metered feature requires adding a case here. A future improvement would be to make this data-driven via a configurable count query per feature.

### Usage (`meter_type: "usage"`)

Period-based counter stored in `feature_usage`. Incremented explicitly via `trackUsage()` at the point of consumption. Resets each billing period.

**When to use:** consumable events that don't leave a countable row (AI credits, API calls, email sends).

```typescript
async trackUsage(userId: string, featureKey: string, incrementBy = 1) {
  const feature = await prisma.features.findUnique({ where: { key: featureKey } });
  if (!feature || feature.meter_type !== "usage") {
    return { success: false, currentUsage: 0, limit: null };
  }

  const subscription = await this.getActiveSubscription(userId);
  if (!subscription) return { success: false, currentUsage: 0, limit: null };

  const usage = await prisma.feature_usage.upsert({
    where: {
      subscription_id_feature_id_period_start: {
        subscription_id: subscription.id,
        feature_id: feature.id,
        period_start: subscription.current_period_start,
      },
    },
    update: { usage_count: { increment: incrementBy }, updated_at: new Date() },
    create: {
      subscription_id: subscription.id,
      feature_id: feature.id,
      period_start: subscription.current_period_start,
      period_end: subscription.current_period_end,
      usage_count: incrementBy,
    },
  });

  const planFeature = await this.getPlanFeature(subscription.plan_id, feature.id);
  const limit = planFeature?.limit_value ?? feature.default_limit;

  return { success: true, currentUsage: usage.usage_count, limit };
}
```

**Call site example — decrement AI credits before an expensive operation:**

```typescript
// In your AI service
const { success, currentUsage, limit } = await entitlementService.trackUsage(userId, "ai_credits", 1);
if (!success) throw new Error("AI credits not available on your plan");
if (limit !== null && currentUsage > limit) throw new Error("AI credit limit reached");

// ... proceed with AI call
```

---

## Section Gating

Section gating decouples access logic from UI presentation. A feature may be inaccessible on a given plan but still visible in the UI as a locked upsell — or completely hidden.

### Behaviors

| Value | Meaning |
|-------|---------|
| `"show"` | Accessible — render normally (default when `hasAccess: true`) |
| `"lock"` | Inaccessible — show the feature with a paywall/upgrade prompt |
| `"hide"` | Inaccessible — do not render at all |

### Storage

Stored as a JSON column on the `plans` table:

```json
{
  "story_view_boards": "lock",
  "task_view_calendar": "lock",
  "note_pro_voices": "hide"
}
```

Any feature key not present in the map defaults to `"hide"` when the user doesn't have access.

### Setting gating behavior (admin mutation)

```typescript
@Mutation(() => Plan)
@UseMiddleware(jwtAuthorizer, adminAuthorizer)
async setSectionGating(
  @Arg("planId", () => ID) planId: string,
  @Arg("input", () => SetSectionGatingInput) input: SetSectionGatingInput,
): Promise<Plan> {
  const plan = await prisma.plans.findUnique({
    where: { id: planId },
    select: { section_gating: true },
  });
  if (!plan) throw new Error("Plan not found");

  const gating = (plan.section_gating as Record<string, string>) ?? {};

  if (input.behavior === "hide") {
    delete gating[input.featureKey]; // "hide" is the default; no need to store it
  } else {
    gating[input.featureKey] = input.behavior; // "lock"
  }

  return prisma.plans.update({
    where: { id: planId },
    data: { section_gating: gating, updated_at: new Date() },
  });
}
```

### Frontend usage

```typescript
// The gatingBehavior field is returned in getMyFeatureAccess
const { hasAccess, gatingBehavior } = featureAccess["story_view_boards"];

if (gatingBehavior === "hide") return null;
if (gatingBehavior === "lock") return <UpgradeBadge feature="Boards" />;
return <BoardsView />;
```

---

## Admin Overrides

Overrides let admins adjust individual subscriptions without editing plan definitions. Useful for beta testers, enterprise deals, support exceptions, and time-limited trials.

### Override types

| `override_type` | Effect |
|----------------|--------|
| `grant` | Enable a feature not included in the subscription's plan |
| `revoke` | Disable a feature that is included in the plan |
| `limit_change` | Override the `limit_value` for a metered feature |

### Creating an override

```typescript
@Mutation(() => SubscriptionOverride)
@UseMiddleware(jwtAuthorizer, adminAuthorizer)
async createSubscriptionOverride(
  @Arg("input", () => CreateOverrideInput) input: CreateOverrideInput,
  @Ctx() ctx: AppContext,
): Promise<SubscriptionOverride> {
  const data = await prisma.subscription_overrides.create({
    data: {
      subscription_id: input.subscriptionId,
      feature_id: input.featureId,
      override_type: input.overrideType,   // "grant" | "revoke" | "limit_change"
      limit_value: input.limitValue,        // only for limit_change
      reason: input.reason,                 // audit note
      expires_at: input.expiresAt,          // optional auto-expiry
      created_by: ctx.user!.id,
    },
  });
  return this.mapOverride(data);
}
```

### Override lookup in entitlement engine

```typescript
private async getActiveOverride(subscriptionId: string, featureId: string) {
  const cacheKey = `${subscriptionId}:${featureId}`;
  if (this._overrideCache.has(cacheKey)) return this._overrideCache.get(cacheKey)!;

  const override = await prisma.subscription_overrides.findFirst({
    where: {
      subscription_id: subscriptionId,
      feature_id: featureId,
      OR: [
        { expires_at: null },
        { expires_at: { gt: new Date() } },
      ],
    },
    orderBy: { created_at: "desc" },
  });

  this._overrideCache.set(cacheKey, override);
  return override;
}
```

---

## GraphQL API Surface

### Admin mutations (require admin role)

```graphql
# Feature registry management
mutation CreateFeature($input: CreateFeatureInput!): Feature
mutation UpdateFeature($id: ID!, $input: UpdateFeatureInput!): Feature
mutation DeleteFeature($id: ID!): Boolean

# Plan management
mutation CreatePlan($input: CreatePlanInput!): Plan
mutation UpdatePlan($id: ID!, $input: UpdatePlanInput!): Plan
mutation ArchivePlan($id: ID!): Plan

# Pricing
mutation SetPlanPrice($planId: ID!, $input: SetPlanPriceInput!): PlanPrice
mutation DeactivatePlanPrice($priceId: ID!): Boolean

# Feature assignment
mutation SetPlanFeatures($planId: ID!, $features: [SetPlanFeatureInput!]!): [PlanFeature!]!
mutation SetSectionGating($planId: ID!, $input: SetSectionGatingInput!): Plan

# Subscription overrides
mutation CreateSubscriptionOverride($input: CreateOverrideInput!): SubscriptionOverride
mutation DeleteSubscriptionOverride($id: ID!): Boolean
```

### User queries

```graphql
# Current user's subscription
query GetMySubscription: Subscription

# Single feature check (for conditional rendering)
query CheckFeatureAccess($featureKey: String!): FeatureAccess

# All features — call once at app load, cache in context
query GetMyFeatureAccess: [FeatureAccess!]!

# Usage stats for a specific feature
query GetFeatureUsageSummary($featureKey: String!): FeatureUsageSummary
```

### Key GraphQL types

```typescript
// Feature in the registry
type Feature {
  id: ID!
  key: String!
  name: String!
  level: String!         // "module" | "feature" | "capability"
  dataType: String!      // "boolean" | "metered"
  meterType: String      // "quota" | "usage" | null
  parentKey: String      // parent feature key (for hierarchy)
  audience: String!      // "all" | "personal" | "business"
  defaultLimit: Int
  category: String
  isActive: Boolean!
}

// Per-user feature access result
type FeatureAccess {
  featureKey: String!
  hasAccess: Boolean!
  limit: Int             // null = unlimited
  currentUsage: Int      // 0 for boolean features
  dataType: String!
  meterType: String
  planName: String
  gatingBehavior: String // "show" | "lock" | "hide"
}

// Admin subscription override
type SubscriptionOverride {
  id: ID!
  subscriptionId: ID!
  featureId: ID!
  overrideType: String!  // "grant" | "revoke" | "limit_change"
  limitValue: Int
  reason: String
  expiresAt: Date
  createdBy: ID!
  featureKey: String
}
```

---

## Frontend Integration

### Provider pattern

Call `getMyFeatureAccess` once at app startup and make the result available via context. This avoids per-component network calls for feature gating.

```typescript
// EntitlementContext.tsx
import { createContext, useContext } from "react";
import { useQuery } from "urql";
import { GET_MY_FEATURE_ACCESS } from "./queries";

type FeatureMap = Record<string, {
  hasAccess: boolean;
  limit: number | null;
  currentUsage: number;
  gatingBehavior: "show" | "lock" | "hide";
}>;

const EntitlementContext = createContext<FeatureMap>({});

export function EntitlementProvider({ children }: { children: React.ReactNode }) {
  const [{ data }] = useQuery({ query: GET_MY_FEATURE_ACCESS });

  const featureMap: FeatureMap = {};
  for (const f of data?.getMyFeatureAccess ?? []) {
    featureMap[f.featureKey] = {
      hasAccess: f.hasAccess,
      limit: f.limit ?? null,
      currentUsage: f.currentUsage ?? 0,
      gatingBehavior: (f.gatingBehavior as "show" | "lock" | "hide") ?? "hide",
    };
  }

  return (
    <EntitlementContext.Provider value={featureMap}>
      {children}
    </EntitlementContext.Provider>
  );
}

export function useFeature(key: string) {
  const map = useContext(EntitlementContext);
  return map[key] ?? { hasAccess: false, limit: null, currentUsage: 0, gatingBehavior: "hide" as const };
}
```

### Using `useFeature` in components

```typescript
import { useFeature } from "@/context/EntitlementContext";
import { FEATURE_KEYS } from "@/constants/featureKeys";

function BoardsTab() {
  const { hasAccess, gatingBehavior } = useFeature(FEATURE_KEYS.STORY_VIEW_BOARDS);

  if (gatingBehavior === "hide") return null;
  if (gatingBehavior === "lock") return <UpgradePrompt feature="Boards view" />;
  return <BoardsView />;
}

function TaskCounter() {
  const { hasAccess, limit, currentUsage } = useFeature(FEATURE_KEYS.TASKS_QUOTA);
  if (!hasAccess || limit === null) return null;
  return <span>{currentUsage} / {limit} tasks</span>;
}
```

---

## Adapting for BigTopa

The system is designed to be product-agnostic. Here is what needs to change and what can be reused as-is.

### Reuse without changes

- **All 6 database models** — copy the Prisma schema verbatim
- **`EntitlementService`** — only `getQuotaCount` needs updating (see below)
- **`getEffectiveAccess`** degradation state machine
- **`getAllFeatureAccess`** batch loader with timeout/error boundaries
- **`trackUsage`** for usage-metered features
- **`subscription_overrides`** admin override system
- **Section gating** storage and resolution
- **`EntitlementProvider` + `useFeature`** frontend hook pattern
- **GraphQL types** — `Feature`, `Plan`, `PlanPrice`, `PlanFeature`, `Subscription`, `FeatureAccess`

### Changes required

#### 1. Feature registry seed data

Replace Doerfy's feature hierarchy with BigTopa's own features. Use the same schema — just different `key`, `name`, `level`, `parent_key`, and `meter_type` values.

```sql
-- Example: BigTopa feature seed
INSERT INTO features (key, name, level, data_type, parent_key, category) VALUES
  ('mod_projects',     'Projects',       'module',     'boolean', null,           'core'),
  ('project_view_board', 'Board View',   'feature',    'boolean', 'mod_projects', 'core'),
  ('project_view_gantt', 'Gantt Chart',  'feature',    'boolean', 'mod_projects', 'core'),
  ('projects_quota',   'Projects',       'feature',    'metered', 'mod_projects', 'core'),
  ('ai_generations',   'AI Generations', 'feature',    'metered', null,           'services');

-- meter_type for the metered features:
UPDATE features SET meter_type = 'quota' WHERE key = 'projects_quota';
UPDATE features SET meter_type = 'usage' WHERE key = 'ai_generations';
```

#### 2. `getQuotaCount` — add BigTopa quota counts

```typescript
private async getQuotaCount(userId: string, featureKey: string): Promise<number> {
  switch (featureKey) {
    // Replace these with BigTopa's data tables and column names
    case "projects_quota":
      return prisma.projects.count({
        where: { owner_id: userId, archived: false },
      });

    case "team_members": {
      const org = await prisma.organizations.findFirst({
        where: { owner_id: userId },
        select: { id: true },
      });
      if (!org) return 0;
      return prisma.org_members.count({ where: { org_id: org.id, active: true } });
    }

    default:
      return 0;
  }
}
```

#### 3. `featureKeys.ts` — BigTopa constants

```typescript
export const FEATURE_KEYS = {
  MOD_PROJECTS:         "mod_projects",
  PROJECT_VIEW_BOARD:   "project_view_board",
  PROJECT_VIEW_GANTT:   "project_view_gantt",
  PROJECTS_QUOTA:       "projects_quota",
  AI_GENERATIONS:       "ai_generations",
  // ... BigTopa-specific feature keys
} as const;
```

#### 4. Subscription resolver context

Wire `ctx.user` and `ctx.tenantId` from BigTopa's auth middleware. The entitlement service only needs `userId` and an optional `tenantId` — it has no other app-specific dependencies.

```typescript
// BigTopa auth middleware example
export async function bigtopajwtAuthorizer({ context }: { context: AppContext }) {
  const token = context.req.headers.authorization?.replace("Bearer ", "");
  const payload = verifyJwt(token);          // BigTopa JWT verification
  context.user = { id: payload.sub, ...payload };
  context.tenantId = payload.org_id ?? null; // BigTopa uses "org_id" instead of "tenant_id"
}
```

#### 5. Stripe integration (optional)

The `StripeSyncService`, `CheckoutService`, and `StripeWebhookHandler` are plug-in components. They reference `plans`, `plan_prices`, and `subscriptions` only — no app-specific tables. Adopt them wholesale, or replace with BigTopa's payment provider by implementing the same `subscription.status` lifecycle.

### Summary of adapter surface

| Component | Action |
|-----------|--------|
| 6 DB models | Copy verbatim |
| `EntitlementService` | Copy; update `getQuotaCount` only |
| `getEffectiveAccess` | Copy verbatim |
| `trackUsage` | Copy verbatim |
| GraphQL types | Copy verbatim |
| Feature seed data | Replace with BigTopa features |
| `featureKeys.ts` | Replace with BigTopa keys |
| Auth middleware context | Adapt to BigTopa JWT shape |
| Stripe services | Adopt or replace with own payment provider |

---

## BigTopa Monetization Feature Hierarchy

**Decision recorded: 2026-04-04**

BigTopa has four distinct payment methods. They share `mod_monetization` as a parent (requires Stripe Connect) but are independently gatable — a tenant can have shop without ticketing, or donations without subscriptions.

```
mod_monetization          (parent — Stripe Connect onboarding required)
  ├── mod_ticketing       ticketed events, capacity management, ticket codes, RSVP
  ├── mod_donations       fundraising, donor messages, donation goals, donor wall
  ├── mod_shop            product catalog, campaigns, cart, fulfillment (self/Printify/digital)
  └── mod_subscriptions   recurring membership plans, gated rooms, subscriber role
```

### Why four separate modules

| Dimension | Ticketing | Donations | Shop | Subscriptions |
|-----------|-----------|-----------|------|---------------|
| Billing | One-time | One-time | One-time | Recurring |
| Stripe API | PaymentIntent | PaymentIntent | PaymentIntent | Subscription |
| Member gets | Time-bound event access | Donor recognition | Physical/digital item | Role + gated access |
| Checkout hook | `useEventCheckout` | `useEventCheckout` | `useShopCheckout` | `useSubscriptionCheckout` (not built) |
| Creates | EventAttendee | EventDonation | Order | MemberSubscription |
| Fulfillment | None | None | Self / Printify / Digital | None — access control only |

### Space type availability

| Space type | Ticketing | Donations | Shop | Subscriptions |
|------------|-----------|-----------|------|---------------|
| Work | ✗ | ✗ | ✗ | ✗ |
| Community | ✗ | ✓ | ✓ | ✓ |
| Event | ✓ | ✓ | ✓ | ✗ |
| Provider | ✗ | ✗ | ✓ | ✓ |

### Feature keys (already in `constants/featureKeys.ts`)

```typescript
MOD_MONETIZATION:   'mod_monetization',   // parent — Stripe Connect required
MOD_TICKETING:      'mod_ticketing',       // child
MOD_DONATIONS:      'mod_donations',       // child (replaces MOD_MONETIZATION as donations gate)
MOD_SHOP:           'mod_shop',            // child
MOD_SUBSCRIPTIONS:  'mod_subscriptions',   // child — not yet built
```

### FitContext derived flags (already in `context/Fit.context.tsx`)

```typescript
monetizationEnabled: boolean   // Stripe Connect onboarded — parent gate
ticketingEnabled: boolean      // mod_ticketing
donationsEnabled: boolean      // mod_donations (to be added)
shopEnabled: boolean           // mod_shop
// subscriptionsEnabled        // to be added when mod_subscriptions is built
```

### Two plan layers (independent)

| Layer | Subscriber | Controls |
|-------|-----------|---------|
| BigTopa SaaS Plan | Tenant ↔ BigTopa | Which modules exist (`mod_shop`, `mod_ticketing`, etc.) |
| Tenant Connect Plan | Member ↔ Tenant | What member can access/buy within the space |

These never merge. A member's subscription to a tenant space is tracked separately from the tenant's subscription to BigTopa.
