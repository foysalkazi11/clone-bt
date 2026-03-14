# BigTopa — Stripe Monetization MVP Handoff
## Stream B First (Event Tickets + Donations), Stream A Minimum Gate

**Date:** March 13, 2026
**Project:** `C:\Users\gsbra\Documents\Apps\blending-space`
**Prerequisite reading:** `CLAUDE.md` (project root), `docs/architecture/Codebase_Audit_Feb2026.md`
**Companion docs:** `docs/architecture/EventSpace_Monetization_Handoff.md`, `docs/architecture/ClaudeCode_Plan.md`

---

## Context — What You're Building and Why

BigTopa is a multitenant SaaS. Tenants create Event Spaces where they can sell tickets and accept donations from members/attendees. This plan implements the payment layer for that MVP use case.

### Routing Architecture Note
All settings pages live inside the three-panel layout at `app/[tenant]/[space]/[room]/`. A real URL looks like:
`/meeks-family/meeks-reunion/main/settings/monetize` (tenant/space/room/settings/...).
Hub-level settings (Stripe Connect) render in the hub space's room. **Never construct app URLs in backend code** — always pass URLs from the frontend, which knows the full routing context.

**The two MVP monetization use cases:**
1. **Ticket purchase** — attendee lands on public event landing page, selects a ticket tier, pays, gets access
2. **Donation** — attendee lands on public event landing page, enters an amount, pays

**Two revenue streams, built in order:**
- **Stream B** (build now) — Tenant bills their audience. Money flows to tenant's bank via Stripe Connect. BigTopa captures a platform fee automatically.
- **Stream A** (skeleton only) — BigTopa bills tenants a SaaS subscription (Free/$79/$199). UI stubs exist. Real wiring is post-MVP.

**Stream A gate for MVP:** A tenant must complete Stripe Connect onboarding before Stream B activates. No paid BigTopa subscription required for MVP.

---

## What Already Exists — Do Not Rebuild

Before touching anything, read these files:

```
app/[tenant]/[space]/[room]/settings/(space)/events/
  partials/form/Form.component.tsx          ← EventForm — full 5-tab form
  partials/form/Form.schema.ts              ← Zod schema with ticketTiers[], donationsEnabled
  partials/form/tickets/TicketsAndDonations.component.tsx  ← Ticket CRUD (react-hook-form)
  partials/form/landing/LandingPage.component.tsx          ← Landing page config

app/[tenant]/[space]/[room]/settings/(hub)/tenant/
  partials/subscription/SubscriptionProvider.tsx           ← MOCKED — see Stream A skeleton
  partials/subscription/SubscriptionDashboard.component.tsx
  partials/subscription/PlanModal.component.tsx
  partials/subscription/PaymentModal.component.tsx         ← Stripe Elements placeholder note inside

app/[tenant]/[space]/[room]/settings/(hub)/monetize/page.tsx
  ← Hub-level monetize page: Stripe Connect button stub + Revenue stubs ALREADY EXIST as UI shells

hooks/api/useEvent.ts                        ← useEditSpaceEvent, useSpaceEvents — GraphQL wired
graphql/event.graphql.ts                     ← EDIT_SPACE_EVENT persists tickets[] to AppSync
utils/eventConfig.ts                         ← saveEventConfig → localStorage bridge for landing page
```

**Key insight:** `ticketTiers[].rooms`, `ticketTiers[].meetups`, `donationsEnabled` are already in the Zod schema and persisted to AppSync. The gap is entirely the payment processing layer.

---

## Phase 0 — Prerequisites (Not Code — Do First)

### 0A. Stripe Platform Account Setup
1. Create/confirm Stripe Platform Account is in **Connect mode** (Stripe Dashboard → Settings → Connect settings → Enable)
2. Set Connect account type to **Express** (not Custom — tenants manage their own payouts/disputes via Stripe's hosted dashboard)

### 0B. Environment Variables
Add to `.env.local` and `.env.production`:

```bash
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PLATFORM_FEE_PERCENT=3
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

### 0C. npm Package
```bash
yarn add stripe @stripe/stripe-js @stripe/react-stripe-js
```

---

## Phase 1 — AppSync GraphQL Schema Additions
**Backend work. Unblocks everything else.**

### 1A. Add to Tenant type in AppSync schema

```graphql
# Add these two fields to the existing Tenant type:
stripeAccountId: String         # Connected Account ID — null until onboarded
stripeAccountStatus: String     # "pending" | "active" | "restricted" | null
```

Update `graphql/tenant.graphql.ts` to include these in the relevant queries (GET_TENANT, etc.).

### 1B. New GraphQL types and mutations

Add to AppSync schema:

```graphql
type ConnectOnboardingResult {
  url: String!
  accountId: String!
}

type ConnectStatus {
  connected: Boolean!
  chargesEnabled: Boolean!
  accountId: String
}

type PaymentIntentResult {
  clientSecret: String!
  paymentIntentId: String!
}

type EventAccessGrant {
  granted: Boolean!
  ticketCode: String
  eventId: String!
}

input AttendeeInfoInput {
  name: String!
  email: String!
}

input CreatePaymentIntentInput {
  spaceEventId: String!
  ticketTierId: String       # null for donations
  amount: Int!               # cents
  currency: String!          # "usd"
  donorMessage: String       # optional, donations only
  attendeeInfo: AttendeeInfoInput!
}

# New mutations:
createConnectOnboardingLink(tenantId: String!, returnUrl: String!, refreshUrl: String!): ConnectOnboardingResult!
createPaymentIntent(input: CreatePaymentIntentInput!): PaymentIntentResult!
confirmEventAccess(paymentIntentId: String!): EventAccessGrant!

# New query:
getTenantConnectStatus(tenantId: String!): ConnectStatus!
```

### 1C. New AppSync Lambda Resolvers

Create three Lambda functions. Map each in AppSync.

**`app/api/stripe/connect-onboarding/route.ts`** (Next.js API route — replaces Lambda)
```typescript
import Stripe from 'stripe';
import { NextRequest, NextResponse } from 'next/server';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { tenantId, returnUrl, refreshUrl } = await req.json();
  const tenant = await getTenantFromDB(tenantId);

  // Create Express account if not exists
  let accountId = tenant.stripeAccountId;
  if (!accountId) {
    const account = await stripe.accounts.create({ type: 'express' });
    accountId = account.id;
    await updateTenantStripeAccount(tenantId, accountId, 'pending');
  }

  // URLs are passed from frontend — it knows the full three-panel routing context
  const link = await stripe.accountLinks.create({
    account: accountId,
    refresh_url: refreshUrl,
    return_url: returnUrl,
    type: 'account_onboarding',
  });

  return NextResponse.json({ url: link.url, accountId });
}
```

**`app/api/stripe/create-payment-intent/route.ts`** (Next.js API route — replaces Lambda)
```typescript
import Stripe from 'stripe';
import { NextRequest, NextResponse } from 'next/server';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { spaceEventId, ticketTierId, amount, currency, attendeeInfo, donorMessage } = await req.json();

  const spaceEvent = await getSpaceEventFromDB(spaceEventId);
  const tenant = await getTenantBySpaceId(spaceEvent.spaceId);

  if (!tenant.stripeAccountId || tenant.stripeAccountStatus !== 'active') {
    throw new Error('Tenant Stripe account not active');
  }

  const feePercent = parseInt(process.env.STRIPE_PLATFORM_FEE_PERCENT || '3');
  const applicationFee = Math.round(amount * feePercent / 100);

  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency,
    application_fee_amount: applicationFee,
    on_behalf_of: tenant.stripeAccountId,
    transfer_data: { destination: tenant.stripeAccountId },
    metadata: {
      spaceEventId,
      ticketTierId: ticketTierId || 'donation',
      attendeeName: attendeeInfo.name,
      attendeeEmail: attendeeInfo.email,
      donorMessage: donorMessage || '',
      tenantId: tenant.tenantId,
    },
  });

  await createPendingRegistration({
    paymentIntentId: paymentIntent.id,
    spaceEventId,
    ticketTierId,
    attendeeInfo,
    amount,
    status: 'pending',
  });

  return NextResponse.json({
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
  });
}
```

**`app/api/stripe/confirm-access/route.ts`** (Next.js API route — replaces Lambda)
```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { paymentIntentId } = await req.json();
  const registration = await getRegistrationByPaymentIntent(paymentIntentId);

  if (!registration || registration.status !== 'confirmed') {
    return NextResponse.json({ granted: false, ticketCode: null, eventId: '' });
  }

  return NextResponse.json({
    granted: true,
    ticketCode: registration.ticketCode,
    eventId: registration.spaceEventId,
  });
}
```

### 1D. New Data Table — `EventRegistrations`

New DynamoDB table (or MongoDB collection):

```typescript
interface EventRegistration {
  _id: string;
  paymentIntentId: string;       // Primary lookup key from webhook
  spaceEventId: string;
  tenantId: string;
  ticketTierId: string | null;   // null = donation
  type: 'ticket' | 'donation';
  amount: number;                // cents
  platformFee: number;           // cents — what BigTopa captured
  attendeeName: string;
  attendeeEmail: string;
  donorMessage?: string;
  ticketCode: string;            // Generated on confirmation (short UUID)
  status: 'pending' | 'confirmed' | 'failed' | 'refunded';
  createdAt: string;
  confirmedAt?: string;
}
```

---

## Phase 2 — Webhook Handler

Single Lambda or Next.js API route. Register the endpoint URL in Stripe Dashboard → Webhooks.

**File:** `app/api/webhooks/stripe/route.ts`

```typescript
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature')!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return new Response('Invalid signature', { status: 400 });
  }

  switch (event.type) {

    // ─── STREAM B: Member paid for ticket or donation ───────────────────────
    case 'payment_intent.succeeded': {
      const pi = event.data.object as Stripe.PaymentIntent;
      const { spaceEventId, ticketTierId, attendeeName, attendeeEmail } = pi.metadata;

      await updateRegistration(pi.id, 'confirmed');
      await grantEventAccess({ spaceEventId, ticketTierId, attendeeEmail, attendeeName });
      await sendTicketConfirmationEmail({ attendeeEmail, attendeeName, spaceEventId });
      break;
    }

    case 'payment_intent.payment_failed': {
      const pi = event.data.object as Stripe.PaymentIntent;
      await updateRegistration(pi.id, 'failed');
      break;
    }

    // ─── STREAM B: Tenant Connect account status changed ────────────────────
    case 'account.updated': {
      const account = event.data.object as Stripe.Account;
      const status = account.charges_enabled ? 'active' : 'restricted';
      await updateTenantConnectStatus(account.id, status);
      break;
    }

    // ─── STREAM A stubs — implement post-MVP ────────────────────────────────
    case 'checkout.session.completed':
      // TODO Phase Stream-A: updateTenantSubscription(event)
      break;
    case 'customer.subscription.updated':
      // TODO Phase Stream-A: syncTenantPlan(event)
      break;
    case 'customer.subscription.deleted':
      // TODO Phase Stream-A: downgradeTenantToFree(event)
      break;
    case 'invoice.payment_failed':
      // TODO Phase Stream-A: triggerTenantDunning(event)
      break;
  }

  return new Response('ok', { status: 200 });
}
```

---

## Phase 3 — Frontend: Connect Onboarding (Hub Monetize Settings)

**The UI shell already exists** in `app/[tenant]/[space]/[room]/settings/(hub)/monetize/page.tsx`.
The "Connect" button under the Payment tab is a stub. Wire it.

### 3A. New GraphQL operations file

Create `graphql/monetize.graphql.ts`:

```typescript
/**
 * NOTE: Using gql from graphql-tag (untyped) instead of @type (codegen-typed)
 * because these operations are new and haven't been through codegen yet.
 * After running `yarn compile` with the backend schema that includes these fields,
 * switch this import to: import { gql } from "@type";
 */
import gql from "graphql-tag";

export const CREATE_CONNECT_ONBOARDING_LINK = gql(`
  mutation CreateConnectOnboardingLink($tenantId: String!) {
    createConnectOnboardingLink(tenantId: $tenantId) {
      url
      accountId
    }
  }
`);

export const GET_TENANT_CONNECT_STATUS = gql(`
  query GetTenantConnectStatus($tenantId: String!) {
    getTenantConnectStatus(tenantId: $tenantId) {
      connected
      chargesEnabled
      accountId
    }
  }
`);

export const CREATE_PAYMENT_INTENT = gql(`
  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
    createPaymentIntent(input: $input) {
      clientSecret
      paymentIntentId
    }
  }
`);

export const CONFIRM_EVENT_ACCESS = gql(`
  mutation ConfirmEventAccess($paymentIntentId: String!) {
    confirmEventAccess(paymentIntentId: $paymentIntentId) {
      granted
      ticketCode
      eventId
    }
  }
`);
```

### 3B. Wire Connect button in monetize/page.tsx (Hub branch only)

The monetize page has three branches: Hub (`SpaceType.All`) shows Payment/Revenue tabs, Event spaces redirect to Events settings, other spaces show a placeholder. **Only the Hub branch has the Connect button.** Wire it in the Hub Payment tab, replacing the stub `<button>Connect</button>` with:

```typescript
'use client';
import { useMutation, useQuery } from '@apollo/client';
import { CREATE_CONNECT_ONBOARDING_LINK, GET_TENANT_CONNECT_STATUS } from '@graphql/monetize.graphql';
import { useTenant } from 'context/Tenant.context';
import { useSearchParams } from 'next/navigation';

const ConnectStripeSection = () => {
  const { tenant } = useTenant();
  const searchParams = useSearchParams();
  const connectResult = searchParams.get('connect'); // 'success' | 'refresh' | null

  const { data: statusData } = useQuery(GET_TENANT_CONNECT_STATUS, {
    variables: { tenantId: tenant._id },
    skip: !tenant._id,
  });

  const [createLink, { loading }] = useMutation(CREATE_CONNECT_ONBOARDING_LINK);

  const handleConnect = async () => {
    const currentUrl = window.location.href.split('?')[0]; // strip existing query params
    const { data } = await createLink({
      variables: {
        tenantId: tenant._id,
        returnUrl: `${currentUrl}?connect=success`,
        refreshUrl: `${currentUrl}?connect=refresh`,
      },
    });
    window.location.href = data.createConnectOnboardingLink.url;
  };

  const status = statusData?.getTenantConnectStatus;

  if (status?.chargesEnabled) {
    return <ConnectActiveBadge />;
  }

  if (connectResult === 'refresh') {
    return (
      <div>
        <p>Onboarding incomplete — please finish connecting your Stripe account.</p>
        <button onClick={handleConnect} disabled={loading}>Continue Stripe Setup</button>
      </div>
    );
  }

  return (
    <button onClick={handleConnect} disabled={loading}>
      {loading ? 'Redirecting to Stripe...' : 'Connect Stripe'}
    </button>
  );
};

const ConnectActiveBadge = () => (
  <span style={{ color: 'green' }}>✓ Stripe connected — accepting payments</span>
);
```

---

## Phase 4 — Frontend: Checkout Flow (Public Event Landing Page)

Member-facing. Triggered from the event landing page ticket cards and donation widget.

### 4A. New checkout hook

Create `hooks/api/useEventCheckout.ts`:

```typescript
import { useMutation } from '@apollo/client';
import { CREATE_PAYMENT_INTENT, CONFIRM_EVENT_ACCESS } from '@graphql/monetize.graphql';

export const useEventCheckout = () => {
  const [createPaymentIntentMutation] = useMutation(CREATE_PAYMENT_INTENT);
  const [confirmAccessMutation] = useMutation(CONFIRM_EVENT_ACCESS);

  const initiateCheckout = async (input: {
    spaceEventId: string;
    ticketTierId?: string;
    amount: number;            // cents
    attendeeInfo: { name: string; email: string };
    donorMessage?: string;
  }) => {
    const { data } = await createPaymentIntentMutation({
      variables: {
        input: {
          ...input,
          currency: 'usd',
        },
      },
    });
    return data.createPaymentIntent; // { clientSecret, paymentIntentId }
  };

  const confirmAccess = async (paymentIntentId: string) => {
    const { data } = await confirmAccessMutation({ variables: { paymentIntentId } });
    return data.confirmEventAccess; // { granted, ticketCode, eventId }
  };

  return { initiateCheckout, confirmAccess };
};
```

### 4B. EventCheckout modal component

Create `partials/organism/EventCheckout/EventCheckout.component.tsx`.

**Key implementation rules:**
- Use `@stripe/react-stripe-js` — `<Elements>` provider wrapping `<PaymentElement>`
- Do NOT build a custom card form — `<PaymentElement>` handles cards, Apple Pay, Google Pay automatically
- Load Stripe.js once at app level (add to root `layout.tsx`):
  ```typescript
  import { loadStripe } from '@stripe/stripe-js';
  const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
  ```
- Flow: `initiateCheckout()` → get `clientSecret` → render `<Elements options={{ clientSecret }}>` → `<PaymentElement>` → `stripe.confirmPayment()` → on success → `confirmAccess(paymentIntentId)` → show ticket code

**Checkout modal structure:**

```typescript
'use client';
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useEventCheckout } from 'hooks/api/useEventCheckout';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface EventCheckoutProps {
  spaceEventId: string;
  selectedTier?: { id: string; name: string; price: number };  // null = donation
  onClose: () => void;
}

export const EventCheckout = ({ spaceEventId, selectedTier, onClose }: EventCheckoutProps) => {
  const { initiateCheckout } = useEventCheckout();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [donationAmount, setDonationAmount] = useState<number>(25);
  const [attendeeInfo, setAttendeeInfo] = useState({ name: '', email: '' });
  const [donorMessage, setDonorMessage] = useState('');
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info');
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const isDonation = !selectedTier;
  const amount = isDonation ? donationAmount * 100 : selectedTier.price * 100; // convert to cents

  const handleProceedToPayment = async () => {
    const result = await initiateCheckout({
      spaceEventId,
      ticketTierId: selectedTier?.id,
      amount,
      attendeeInfo,
      donorMessage: isDonation ? donorMessage : undefined,
    });
    setClientSecret(result.clientSecret);
    setPaymentIntentId(result.paymentIntentId);
    setStep('payment');
  };

  if (step === 'success') {
    return <CheckoutSuccess ticketCode={ticketCode} isDonation={isDonation} onClose={onClose} />;
  }

  if (step === 'payment' && clientSecret) {
    return (
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <CheckoutPaymentStep
          paymentIntentId={paymentIntentId!}
          onSuccess={(code) => { setTicketCode(code); setStep('success'); }}
        />
      </Elements>
    );
  }

  return (
    <CheckoutInfoStep
      isDonation={isDonation}
      selectedTier={selectedTier}
      donationAmount={donationAmount}
      setDonationAmount={setDonationAmount}
      attendeeInfo={attendeeInfo}
      setAttendeeInfo={setAttendeeInfo}
      donorMessage={donorMessage}
      setDonorMessage={setDonorMessage}
      onProceed={handleProceedToPayment}
      onClose={onClose}
    />
  );
};

const CheckoutPaymentStep = ({ paymentIntentId, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { confirmAccess } = useEventCheckout();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.href }, // fallback for redirect flows
      redirect: 'if_required',
    });

    if (error) {
      // show error to user
      return;
    }

    // Payment succeeded without redirect — confirm access
    const grant = await confirmAccess(paymentIntentId);
    if (grant.granted) {
      onSuccess(grant.ticketCode);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button type="submit" disabled={!stripe}>Complete Purchase</button>
    </form>
  );
};
```

### 4C. Wire into event landing page components

**Important:** The landing page server component (`app/[tenant]/event/[eventId]/page.tsx`) cannot use client hooks. Wire the checkout modal into the **client-side** landing page components where the purchase/donate buttons already exist:

- **Ticket purchase:** `partials/pages/event-landing/partials/EventTickets.tsx` — the "Get Tickets" / tier selection flow
- **Donations:** `partials/pages/event-landing/partials/DonationForm.tsx` — the donation amount + submit flow

```typescript
// In EventTickets.tsx — on tier selection / "Get Tickets" button:
<EventCheckout
  spaceEventId={eventId}
  selectedTier={{ id: tier.id, name: tier.name, price: tier.price }}
  onClose={() => setCheckoutOpen(false)}
/>

// In DonationForm.tsx — on "Donate" button:
<EventCheckout
  spaceEventId={eventId}
  selectedTier={undefined}  // null = donation flow
  onClose={() => setCheckoutOpen(false)}
/>
```

**Price convention:** `TicketTier.price` stores dollars (e.g., 100 = $100). Conversion to cents (Stripe expects cents) happens at the API boundary in `useEventCheckout.ts` (`amount: price * 100`).

---

## Phase 5 — Stream A Skeleton (Do Not Implement — Stubs Only)

### 5A. Super Admin route scaffold

Create the directory structure with stub pages only:

```
app/admin/
  layout.tsx            ← AdminGuard stub (see below)
  page.tsx              ← Dashboard stub
  tenants/
    page.tsx            ← STUB — port Doerfy TenantManagement later
  users/
    page.tsx            ← STUB — port Doerfy UserManagement later
  plans/
    page.tsx            ← STUB — port Doerfy PlanManager later
  revenue/
    page.tsx            ← STUB — platform revenue dashboard later
  marketing/
    page.tsx            ← STUB — port Doerfy MarketingAdmin later
```

**`app/admin/layout.tsx`** (stub):
```typescript
/**
 * BigTopa Super Admin Layout — STUB
 *
 * TODO: Gate to BigTopa staff role via Casdoor role claim ('bigtopa_admin')
 *
 * Import pattern will mirror Doerfy's AdminLayout + AdminGuard:
 *   Doerfy source: apps/web/src/components/admin/AdminLayout.tsx
 *   Doerfy source: apps/web/src/components/AdminLayout.tsx (AdminGuard)
 *
 * Port sequence (post-MVP):
 *   1. Port TenantManagement  → app/admin/tenants/   (swap urql→Apollo, Supabase→AppSync)
 *   2. Port UserManagement    → app/admin/users/
 *   3. Port PlanManager       → app/admin/plans/      (add BigTopa plan tiers)
 *   4. Port MarketingAdmin    → app/admin/marketing/  (already modular)
 *   5. Build Revenue dashboard → app/admin/revenue/   (net new — Stripe Balance API)
 *
 *   Doerfy TenantManagement at:
 *     apps/web/src/screens/Admin/TenantManagement.tsx
 *     Has: live tenant table, search/sort/filter, suspend/reactivate/delete,
 *     detail panel, CSV export, MRR + stats cards (Total/New/Active/Suspended/Paid/Members/MRR)
 *     Uses GET_ALL_TENANTS, ADMIN_TOGGLE_TENANT, ADMIN_DELETE_TENANT (urql → port to Apollo)
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // TODO: Replace with real AdminGuard checking Casdoor role claim
  return <div>{children}</div>;
}
```

**`app/admin/page.tsx`** (stub):
```typescript
/**
 * BigTopa Platform Admin Dashboard — STUB
 *
 * Final shape: mirrors Doerfy screens/Admin/Admin.tsx
 *   - User Manager card → /admin/users
 *   - Tenant Manager card → /admin/tenants
 *   - Plan Manager card → /admin/plans
 *   - Revenue card → /admin/revenue
 *   - Marketing card → /admin/marketing
 */
export default function AdminDashboard() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>BigTopa Admin — Coming Soon</h1>
      <p>Super admin dashboard. Port from Doerfy /admin post-MVP.</p>
    </div>
  );
}
```

### 5B. Stream A subscription TODO comments

Add this block to the top of `SubscriptionProvider.tsx`:

```typescript
/**
 * STREAM A — Post-MVP Implementation Guide
 * =========================================
 * This provider currently uses MOCKED data.
 * Replace with live Stripe Billing by porting from Doerfy.
 *
 * SOURCE FILES (Doerfy):
 *   apps/web/src/modules/plans/queries.ts  ← all Stripe billing GraphQL ops
 *   apps/web/src/screens/Admin/PlanManager/index.tsx  ← plan CRUD UI
 *   apps/web/src/screens/Admin/PlanManager/types.ts  ← Plan, Feature, PlanPrice types
 *
 * PORT THESE QUERIES to graphql/subscription.graphql.ts:
 *   GET_ALL_PLANS, GET_ACTIVE_PLANS, GET_MY_SUBSCRIPTION, GET_TENANT_SUBSCRIPTION
 *   CREATE_CHECKOUT_SESSION, CREATE_BILLING_PORTAL_SESSION, CONFIRM_CHECKOUT_SESSION
 *   SYNC_PLANS_TO_STRIPE, CANCEL_SUBSCRIPTION, UPDATE_SEAT_COUNT
 *   GET_MY_FEATURE_ACCESS, CHECK_FEATURE_ACCESS
 *   ADMIN_CHANGE_PLAN, ADMIN_UPDATE_SUBSCRIPTION_STATUS
 *
 * SWAP: urql gql → Apollo gql, Supabase resolvers → AppSync Lambda resolvers
 *
 * WIRING:
 *   PlanModal → CREATE_CHECKOUT_SESSION → Stripe hosted checkout page
 *   After redirect back → CONFIRM_CHECKOUT_SESSION → update subscription record
 *   "Manage Billing" button → CREATE_BILLING_PORTAL_SESSION → Stripe billing portal
 *
 * WEBHOOK CASES (already stubbed in app/api/webhooks/stripe/route.ts):
 *   checkout.session.completed  → updateTenantSubscription
 *   customer.subscription.updated → syncTenantPlan
 *   customer.subscription.deleted → downgradeTenantToFree
 *   invoice.payment_failed → triggerTenantDunning (email tenant, grace period)
 *
 * BIGTOPAPLAN TIERS (from ClaudeCode_Plan.md):
 *   Free "Solo Ring"   — 5 users,  5 spaces,  2GB  — $0/mo
 *   Team "Center Ring" — 20 users, 20 spaces, 20GB — $79/mo ($790/yr)
 *   Pro "Three Ring"   — 50 users, 50 spaces, 50GB — $199/mo ($1,990/yr)
 */
```

### 5C. Create `graphql/subscription.graphql.ts` skeleton

```typescript
/**
 * BigTopa Subscription & Entitlement GraphQL Operations
 * ======================================================
 * STUB — Port from Doerfy apps/web/src/modules/plans/queries.ts
 *
 * Swap: urql `gql` → Apollo `gql` from "@type/gql"
 * Swap: Supabase/GraphQL Yoga resolvers → AppSync Lambda resolvers
 *
 * When implementing, add these operations:
 *
 * PLAN QUERIES:       GET_ALL_PLANS, GET_ACTIVE_PLANS, GET_PLAN
 * SUBSCRIPTION:       GET_MY_SUBSCRIPTION, GET_TENANT_SUBSCRIPTION, GET_ALL_SUBSCRIPTIONS
 * ENTITLEMENT:        GET_MY_FEATURE_ACCESS, CHECK_FEATURE_ACCESS, GET_MY_FEATURE_USAGE
 * CHECKOUT:           CREATE_CHECKOUT_SESSION, CREATE_BILLING_PORTAL_SESSION,
 *                     CONFIRM_CHECKOUT_SESSION, PREVIEW_PLAN_CHANGE
 * ADMIN:              SYNC_PLANS_TO_STRIPE, ADMIN_CHANGE_PLAN, ADMIN_UPDATE_SUBSCRIPTION_STATUS
 *                     CREATE_OVERRIDE, DELETE_OVERRIDE, GET_SUBSCRIPTION_OVERRIDES
 * MUTATIONS:          CANCEL_SUBSCRIPTION, RESUME_SUBSCRIPTION, UPDATE_SEAT_COUNT,
 *                     TRACK_FEATURE_USAGE
 */

export {}; // placeholder — remove when implementing
```

---

## Build Order Summary

| # | Phase | What | Blocks |
|---|---|---|---|
| 0 | Pre | Stripe platform account + env vars | Everything |
| 1A | Backend | AppSync schema: `stripeAccountId` + `stripeAccountStatus` on Tenant | 1B, 3 |
| 1B | Backend | AppSync mutations + 3 Lambda resolvers | 3, 4 |
| 1C | Backend | `EventRegistrations` DynamoDB/MongoDB table | Webhook, access grant |
| 2 | Backend | Webhook Lambda / Next.js API route | Access grant on payment |
| 3A | Frontend | `graphql/monetize.graphql.ts` | 3B, 4A |
| 3B | Frontend | Wire Connect button in hub monetize settings | Tenant can accept payments |
| 4A | Frontend | `hooks/api/useEventCheckout.ts` | 4B |
| 4B | Frontend | `EventCheckout` modal with Stripe Elements | 4C |
| 4C | Frontend | Wire checkout into event landing page | **Go-live** |
| 5 | Frontend | Stream A skeletons + TODO stubs | Future sprint (no blocking) |

**MVP is live when:** a tenant completes Connect onboarding (Phase 3B) and a member can buy a ticket or make a donation through the event landing page (Phase 4C).

---

## Architectural Rules to Follow

These rules are from `CLAUDE.md` — don't deviate:

- **Atomic Design only** — new components go in `partials/atoms → molecules → organism → templates → pages`. No `src/features/` directory.
- **SCSS modules + Tailwind hybrid** — use `.module.scss` for component-scoped styles alongside Tailwind utilities. No inline styles.
- **GraphQL operations** go in `graphql/{entity}.graphql.ts`. New file: `graphql/monetize.graphql.ts`.
- **React contexts** go in `context/`. If a checkout context is needed, create `context/EventCheckout.context.tsx`.
- **Custom hooks** go in `hooks/api/` for data operations.
- **TypeScript strict** — zero `any` types, explicit return types on exported functions.
- **Apollo Client** — use `useQuery`/`useMutation` from `@apollo/client`. Not urql (that's Doerfy).
- **Zod + react-hook-form** — form validation pattern already established in event form.

---

## Files Created or Modified by This Plan

### New files:
```
app/api/stripe/connect-onboarding/route.ts         (Next.js API route)
app/api/stripe/create-payment-intent/route.ts       (Next.js API route)
app/api/stripe/confirm-access/route.ts              (Next.js API route)
app/api/webhooks/stripe/route.ts                    (Webhook handler)
app/admin/layout.tsx                                (stub)
app/admin/page.tsx                                  (stub)
app/admin/tenants/page.tsx                          (stub)
app/admin/users/page.tsx                            (stub)
app/admin/plans/page.tsx                            (stub)
app/admin/revenue/page.tsx                          (stub)
app/admin/marketing/page.tsx                        (stub)
graphql/monetize.graphql.ts
graphql/subscription.graphql.ts                     (stub)
hooks/api/useEventCheckout.ts
partials/organism/EventCheckout/EventCheckout.component.tsx
partials/organism/EventCheckout/EventCheckout.module.scss
```

### Modified files:
```
app/[tenant]/[space]/[room]/settings/(hub)/monetize/page.tsx
  → Wire ConnectStripeSection in Hub branch (SpaceType.All) replacing stub button

app/[tenant]/[space]/[room]/settings/(hub)/tenant/partials/subscription/SubscriptionProvider.tsx
  → Add Stream A TODO comment block at top

graphql/tenant.graphql.ts
  → Add stripeAccountId + stripeAccountStatus to relevant queries

partials/pages/event-landing/partials/EventTickets.tsx
  → Import + wire <EventCheckout> modal for ticket purchases

partials/pages/event-landing/partials/DonationForm.tsx
  → Import + wire <EventCheckout> modal for donations
```

---

## Reference — Doerfy Source Files for Stream A Port (Post-MVP)

When Stream A work begins, the primary Doerfy source files to port are:

| Doerfy file | BigTopa destination | Notes |
|---|---|---|
| `apps/web/src/screens/Admin/Admin.tsx` | `app/admin/page.tsx` | Dashboard shell |
| `apps/web/src/screens/Admin/TenantManagement.tsx` | `app/admin/tenants/page.tsx` | Full tenant table — swap urql→Apollo |
| `apps/web/src/screens/Admin/UserManagement.tsx` | `app/admin/users/page.tsx` | Swap urql→Apollo |
| `apps/web/src/screens/Admin/PlanManager/index.tsx` | `app/admin/plans/page.tsx` | Add BigTopa plan tiers |
| `apps/web/src/screens/Admin/MarketingAdmin.tsx` | `app/admin/marketing/page.tsx` | Already modular |
| `apps/web/src/modules/plans/queries.ts` | `graphql/subscription.graphql.ts` | ~20 GraphQL ops — swap gql import |
| `apps/web/src/modules/tenants/queries.ts` | Extend `graphql/tenant.graphql.ts` | GET_ALL_TENANTS etc. |

Doerfy project path: `C:\Users\gsbra\Documents\Apps\doerfy`

---

## Known Gaps — Post-MVP Considerations

These items are out of scope for the initial Stripe MVP but should be addressed in subsequent iterations:

### 1. Ticket Capacity Enforcement
The current schema has `TicketTier` with no `maxQuantity` or `soldCount` fields. Without these, there is no way to enforce capacity limits or show "Sold Out" states on the landing page. **To add:**
- Add `maxQuantity: number` and `soldCount: number` to the ticket tier schema (both Zod + GraphQL)
- The `create-payment-intent` API route should check `soldCount < maxQuantity` before creating a PaymentIntent
- The webhook handler should atomically increment `soldCount` on successful payment (use DynamoDB conditional writes or MongoDB `$inc` to avoid race conditions)
- Landing page `TicketCalculator` should disable quantity selectors when remaining capacity is zero

### 2. Virtual Event Room Access Grant
For Virtual and Hybrid events, ticket purchase should grant access to specific rooms/meetups (the `rooms` field on ticket tiers). The current `grantEventAccess()` stub in the webhook handler needs to:
- Look up the purchased tier's `rooms` array
- Add the attendee as a participant in those rooms via existing `addParticipant` GraphQL mutations
- For meetup access, create or update the attendee's meetup permissions
- This is blocked on the backend participant/permissions API — document the expected interface so backend can implement

### 3. Refund Handling
The webhook handler does not yet handle `charge.refunded` events. When implemented:
- Revoke event access (remove participant from rooms if virtual)
- Update `EventRegistration.status` to `'refunded'`
- Decrement `soldCount` on the ticket tier

### 4. Email Notifications
`sendTicketConfirmationEmail()` is called in the webhook but not implemented. Needs:
- Email template with ticket code, event details, and calendar invite (.ics)
- Integration with existing notification system (Pusher) or SES/SendGrid
