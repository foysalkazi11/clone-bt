import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * Query AppSync (public API_KEY auth) to resolve:
 *   spaceEventId → spaceId → tenant.tenantId
 *
 * Uses two public (API_KEY) queries:
 *   1. getASpaceEventGlobal — gets the event's spaceId (no auth needed)
 *   2. getEntitiesMetaInfoGlobal — gets tenantInfo from spaceId alone
 *
 * NOTE: We previously used getASpaceGlobal for Step 2, but its input type
 * (GetASpaceByIdGlobalInput) requires BOTH spaceId AND tenantId — creating
 * a circular dependency since tenantId is what we're trying to resolve.
 * getEntitiesMetaInfoGlobal accepts spaceId as optional-only input and
 * returns tenantInfo.tenantId, breaking the cycle.
 */
async function resolveTenantId(spaceEventId: string): Promise<string | null> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  if (!endpoint || !apiKey) {
    console.warn("[Connect] AppSync config missing — cannot resolve tenant from event");
    return null;
  }

  const headers = { "Content-Type": "application/json", "x-api-key": apiKey };

  try {
    // Step 1: Get the event's spaceId
    const eventRes = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query GetEvent($spaceEventId: ID!) {
          getASpaceEventGlobal(spaceEventId: $spaceEventId) { spaceId }
        }`,
        variables: { spaceEventId },
      }),
    });
    const eventData = await eventRes.json();
    const spaceId = eventData?.data?.getASpaceEventGlobal?.spaceId;

    if (!spaceId) {
      console.warn(`[Connect] Event ${spaceEventId} has no spaceId`);
      return null;
    }

    // Step 2: Resolve space → tenant via getEntitiesMetaInfoGlobal
    // This query accepts spaceId alone (tenantId is optional) and returns
    // the tenant metadata including tenantId.
    const metaRes = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query GetEntityMeta($input: GetEntitiesMetaInfoGlobalInput!) {
          getEntitiesMetaInfoGlobal(input: $input) {
            tenantInfo { tenantId }
          }
        }`,
        variables: { input: { spaceId } },
      }),
    });
    const metaData = await metaRes.json();
    const tenantId = metaData?.data?.getEntitiesMetaInfoGlobal?.tenantInfo?.tenantId;

    if (!tenantId) {
      console.warn(
        `[Connect] Space ${spaceId} → no tenantId via getEntitiesMetaInfoGlobal`,
        metaData?.errors ? JSON.stringify(metaData.errors) : "(no GQL errors)",
      );
      return null;
    }

    console.log(`[Connect] Resolved: event=${spaceEventId} → space=${spaceId} → tenant=${tenantId}`);
    return tenantId;
  } catch (err) {
    console.error("[Connect] resolveTenantId failed:", err);
    return null;
  }
}

/**
 * Find the Stripe Connect account for a tenant by matching metadata.tenantId.
 *
 * Paginates through all connected accounts (Stripe returns max 100 per page).
 * TODO: Replace with a direct DB lookup (Tenant.stripeAccountId) once the
 * authenticated tenant query is accessible from this server route, or add
 * stripeAccountId to the TenantGlobal type in the GraphQL schema.
 */
async function resolveConnectedAccount(tenantId: string): Promise<string | null> {
  if (!tenantId) {
    console.warn("[Connect] resolveConnectedAccount called with empty tenantId");
    return null;
  }

  try {
    const stripe = getStripe();
    let hasMore = true;
    let startingAfter: string | undefined;
    let pageCount = 0;

    while (hasMore) {
      const params: Stripe.AccountListParams = { limit: 100 };
      if (startingAfter) params.starting_after = startingAfter;

      const accounts = await stripe.accounts.list(params);
      pageCount++;

      if (pageCount === 1) {
        console.log(`[Connect] Looking for tenantId="${tenantId}" (page 1, ${accounts.data.length} accounts)`);
      }

      for (const acct of accounts.data) {
        if (acct.metadata?.tenantId === tenantId && acct.charges_enabled) {
          console.log(`[Connect] Matched → ${acct.id} (found on page ${pageCount})`);
          return acct.id;
        }
      }

      hasMore = accounts.has_more;
      if (hasMore && accounts.data.length > 0) {
        startingAfter = accounts.data[accounts.data.length - 1].id;
      }
    }

    console.warn(`[Connect] No matching account found for tenantId="${tenantId}" (searched ${pageCount} page(s))`);
  } catch (err) {
    console.error("[Connect] accounts.list failed:", err);
  }
  return null;
}

interface AttendeeDetail {
  firstName: string;
  lastName: string;
  type: string;
  city?: string;
  relationship?: string;
}

interface CreatePaymentIntentBody {
  spaceEventId: string;
  resolvedTenantId?: string; // Server-resolved tenant ID (from event page SSR)
  tenantId?: string; // URL slug — may be space slug, not tenant ID
  type: "ticket" | "donation";
  amount: number; // dollars — converted to cents here
  currency?: string;
  attendeeName: string;
  attendeeEmail: string;
  ticketTierId?: string;
  donorMessage?: string;
  stripeConnectedAccountId?: string; // tenant's Connect account — enables split payments
  selections?: Array<{
    tierId: string;
    tierName: string;
    quantity: number;
    price: number;
  }>;
  attendees?: AttendeeDetail[];
}

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: CreatePaymentIntentBody = await req.json();
    const {
      spaceEventId,
      resolvedTenantId,
      tenantId: urlSlug,
      type,
      amount,
      currency = "usd",
      attendeeName,
      attendeeEmail,
      ticketTierId,
      donorMessage,
      stripeConnectedAccountId,
      selections,
      attendees,
    } = body;

    if (!spaceEventId || !amount || amount <= 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const amountInCents = Math.round(amount * 100);

    // ── Resolve connected account ──────────────────────────────────
    // Priority:
    //   1. Explicit param from client (authenticated pages with tenant context)
    //   2. resolvedTenantId from event page SSR (server-resolved, most reliable)
    //   3. AppSync chain: event → space → tenant (fallback)
    //   4. URL slug as tenantId directly (legacy fallback)
    let connectedAccountId = stripeConnectedAccountId || null;
    let canonicalTenantId: string | null = null;
    let resolutionPath = "none";

    if (connectedAccountId) {
      resolutionPath = "explicit";
      canonicalTenantId = resolvedTenantId || urlSlug || null;
    }

    // Path 2: Use resolvedTenantId from event page SSR
    if (!connectedAccountId && resolvedTenantId) {
      connectedAccountId = await resolveConnectedAccount(resolvedTenantId);
      if (connectedAccountId) {
        canonicalTenantId = resolvedTenantId;
        resolutionPath = "resolvedTenantId";
      }
    }

    // Path 3: AppSync chain fallback (event → space → tenant)
    if (!connectedAccountId) {
      const chainTenantId = await resolveTenantId(spaceEventId);
      if (chainTenantId) {
        connectedAccountId = await resolveConnectedAccount(chainTenantId);
        if (connectedAccountId) {
          canonicalTenantId = chainTenantId;
          resolutionPath = "appSyncChain";
        }
      }
    }

    // Path 4: URL slug as tenantId directly (works when slug IS the tenant ID)
    if (!connectedAccountId && urlSlug) {
      connectedAccountId = await resolveConnectedAccount(urlSlug);
      if (connectedAccountId) {
        canonicalTenantId = urlSlug;
        resolutionPath = "urlSlugFallback";
      }
    }

    const effectiveTenantId = canonicalTenantId || resolvedTenantId || urlSlug;

    // Build metadata for webhook handler
    const metadata: Record<string, string> = {
      spaceEventId,
      type,
      attendeeName,
      attendeeEmail,
    };
    if (effectiveTenantId) metadata.tenantId = effectiveTenantId;

    if (ticketTierId) metadata.ticketTierId = ticketTierId;
    if (donorMessage) metadata.donorMessage = donorMessage;
    if (selections) metadata.selections = JSON.stringify(selections);
    if (attendees) metadata.attendees = JSON.stringify(attendees);

    // Build PaymentIntent params — Connect mode if tenant has a connected account
    const params: Stripe.PaymentIntentCreateParams = {
      amount: amountInCents,
      currency,
      metadata,
      receipt_email: attendeeEmail,
      automatic_payment_methods: { enabled: true },
    };

    if (connectedAccountId) {
      // Stripe Connect: money goes to tenant, BigTopa takes platform fee
      const feePercent = parseFloat(process.env.STRIPE_PLATFORM_FEE_PERCENT || "0") / 100;
      console.log(`[Connect] Resolution: path=${resolutionPath}, tenant=${effectiveTenantId}, account=${connectedAccountId}, fee=${feePercent * 100}%`);
      params.transfer_data = { destination: connectedAccountId };
      if (feePercent > 0) {
        params.application_fee_amount = Math.round(amountInCents * feePercent);
      }
    } else {
      console.warn(`[Connect] Resolution: path=${resolutionPath}, tenant=${effectiveTenantId}, account=NONE — payment goes to platform only`);
    }

    const paymentIntent = await getStripe().paymentIntents.create(params);

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (err) {
    console.error("Stripe create-payment-intent error:", err);
    const message =
      err instanceof Stripe.errors.StripeError
        ? err.message
        : err instanceof Error
          ? err.message
          : "Payment initialization failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
