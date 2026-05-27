import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * Test the EXACT AppSync resolution chain used by create-payment-intent:
 *   spaceEventId → getASpaceEventGlobal → spaceId
 *   spaceId → getEntitiesMetaInfoGlobal → tenantId
 *   tenantId → Stripe accounts.list → connectedAccountId
 */
async function testResolutionChain(spaceEventId: string): Promise<{
  step1_spaceId: string | null;
  step1_error: string | null;
  step2_tenantId: string | null;
  step2_error: string | null;
  step3_connectedAccountId: string | null;
  envCheck: { hasEndpoint: boolean; hasApiKey: boolean };
}> {
  const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

  const result = {
    step1_spaceId: null as string | null,
    step1_error: null as string | null,
    step2_tenantId: null as string | null,
    step2_error: null as string | null,
    step3_connectedAccountId: null as string | null,
    envCheck: { hasEndpoint: !!endpoint, hasApiKey: !!apiKey },
  };

  if (!endpoint || !apiKey) return result;

  const headers = { "Content-Type": "application/json", "x-api-key": apiKey };

  // Step 1: event → spaceId (try ObjectId query first, then slug query)
  const isObjectId = /^[a-f0-9]{24}$/i.test(spaceEventId);
  try {
    if (isObjectId) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          query: `query($spaceEventId: ID!) {
            getASpaceEventGlobal(spaceEventId: $spaceEventId) { spaceId configJson }
          }`,
          variables: { spaceEventId },
        }),
      });
      const data = await res.json();
      if (data.errors) {
        result.step1_error = JSON.stringify(data.errors);
      } else {
        const event = data?.data?.getASpaceEventGlobal;
        result.step1_spaceId = event?.spaceId ?? null;
        // Extract tenantId from configJson (Option E)
        if (event?.configJson) {
          try {
            const config = JSON.parse(event.configJson);
            if (config.tenantId) result.step2_tenantId = config.tenantId;
          } catch { /* invalid JSON */ }
        }
      }
    } else {
      // Slug-based lookup
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          query: `query($spaceSlug: String!) {
            getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) { spaceId configJson }
          }`,
          variables: { spaceSlug: spaceEventId },
        }),
      });
      const data = await res.json();
      if (data.errors) {
        result.step1_error = JSON.stringify(data.errors);
      } else {
        const event = data?.data?.getSpaceEventBySlugGlobal;
        result.step1_spaceId = event?.spaceId ?? null;
        if (event?.configJson) {
          try {
            const config = JSON.parse(event.configJson);
            if (config.tenantId) result.step2_tenantId = config.tenantId;
          } catch { /* invalid JSON */ }
        }
      }
    }
  } catch (err) {
    result.step1_error = err instanceof Error ? err.message : "fetch failed";
  }

  if (!result.step1_spaceId) return result;

  // Step 2: spaceId → tenantId
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query($input: GetEntitiesMetaInfoGlobalInput!) {
          getEntitiesMetaInfoGlobal(input: $input) {
            tenantInfo { tenantId }
          }
        }`,
        variables: { input: { spaceId: result.step1_spaceId } },
      }),
    });
    const data = await res.json();
    if (data.errors) {
      result.step2_error = JSON.stringify(data.errors);
    } else {
      result.step2_tenantId = data?.data?.getEntitiesMetaInfoGlobal?.tenantInfo?.tenantId ?? null;
      if (!result.step2_tenantId) {
        // Show full response for debugging
        result.step2_error = `No tenantId in response: ${JSON.stringify(data?.data?.getEntitiesMetaInfoGlobal)}`;
      }
    }
  } catch (err) {
    result.step2_error = err instanceof Error ? err.message : "fetch failed";
  }

  if (!result.step2_tenantId) return result;

  // Step 3: tenantId → Stripe account
  try {
    const accounts = await getStripe().accounts.list({ limit: 100 });
    for (const acct of accounts.data) {
      if (acct.metadata?.tenantId === result.step2_tenantId && acct.charges_enabled) {
        result.step3_connectedAccountId = acct.id;
        break;
      }
    }
  } catch {
    // non-critical
  }

  return result;
}

/**
 * GET /api/stripe/debug-resolve?tenantId=xxx
 * GET /api/stripe/debug-resolve?spaceEventId=xxx  (tests full AppSync chain)
 */
export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get("tenantId");
  const spaceEventId = searchParams.get("spaceEventId");

  try {
    // If spaceEventId is provided, test the full resolution chain
    if (spaceEventId) {
      const chain = await testResolutionChain(spaceEventId);
      return NextResponse.json({ spaceEventId, resolutionChain: chain });
    }

    if (!tenantId) {
      return NextResponse.json(
        { error: "Provide tenantId or spaceEventId" },
        { status: 400 },
      );
    }

    const accounts = await getStripe().accounts.list({ limit: 100 });
    const allAccounts = accounts.data.map((a) => ({
      id: a.id,
      metadataTenantId: a.metadata?.tenantId ?? null,
      metadataSpaceSlugs: a.metadata?.spaceSlugs ?? null,
      chargesEnabled: a.charges_enabled,
    }));

    const matched = accounts.data.find((a) => {
      if (!a.charges_enabled) return false;
      if (a.metadata?.tenantId === tenantId) return true;
      const spaceSlugs = (a.metadata?.spaceSlugs || "").split(",").map((s: string) => s.trim()).filter(Boolean);
      return spaceSlugs.includes(tenantId);
    });

    const recentPIs = await getStripe().paymentIntents.list({ limit: 5 });
    const piInfo = recentPIs.data.map((pi) => ({
      id: pi.id,
      amount: pi.amount,
      status: pi.status,
      created: new Date(pi.created * 1000).toISOString(),
      metadataTenantId: pi.metadata?.tenantId ?? null,
      metadataSpaceEventId: pi.metadata?.spaceEventId ?? null,
      transferData: pi.transfer_data ?? null,
    }));

    return NextResponse.json({
      tenantId,
      allAccounts,
      resolvedAccount: matched ? { id: matched.id } : null,
      recentPaymentIntents: piInfo,
    });
  } catch (err) {
    console.error("Debug resolve error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Debug failed" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/stripe/debug-resolve
 * Body: { accountId: string, spaceSlugs: string }
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const { accountId, spaceSlugs } = await req.json();

    if (!accountId || !spaceSlugs) {
      return NextResponse.json(
        { error: "Missing accountId or spaceSlugs" },
        { status: 400 },
      );
    }

    const account = await getStripe().accounts.update(accountId, {
      metadata: { spaceSlugs },
    });

    return NextResponse.json({
      accountId: account.id,
      metadata: account.metadata,
    });
  } catch (err) {
    console.error("Update account metadata error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 },
    );
  }
}
