import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  }
  return new Stripe(key);
};

interface ConnectOnboardingBody {
  tenantId: string;
  tenantName?: string; // used for business_profile on new accounts
  tenantSlug?: string; // used to build business_profile.url
  email?: string; // pre-fill email on Express account — streamlines live-mode onboarding
  businessType?: "individual" | "company" | "non_profit"; // default: individual
  country?: string; // ISO 3166-1 alpha-2, default: US
  stripeAccountId?: string; // existing account — resume onboarding
  returnPath: string; // e.g. "/meeks-family/meeks-reunion/main/settings/monetize"
}

/**
 * POST /api/stripe/connect-onboarding
 *
 * 1. Creates a Stripe Express account (or reuses existing) for a tenant.
 * 2. Generates an Account Link for hosted onboarding.
 * 3. Returns the onboarding URL — frontend redirects the user.
 *
 * After the user completes onboarding, Stripe redirects to returnPath.
 * The account.updated webhook fires to confirm charges_enabled.
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: ConnectOnboardingBody = await req.json();
    const {
      tenantId,
      tenantName,
      tenantSlug,
      email,
      businessType = "individual",
      country = "US",
      stripeAccountId,
      returnPath,
    } = body;

    if (!tenantId || !returnPath) {
      return NextResponse.json(
        { error: "Missing tenantId or returnPath" },
        { status: 400 },
      );
    }

    // Amplify SSR Lambdas see internal URLs (localhost:3000) — use forwarded headers for the public origin
    const headers = new Headers(req.headers);
    const forwardedHost = headers.get("x-forwarded-host") || headers.get("host") || "";
    const forwardedProto = headers.get("x-forwarded-proto") || "https";
    const origin = forwardedHost
      ? `${forwardedProto}://${forwardedHost}`
      : new URL(req.url).origin;
    let accountId = stripeAccountId;

    // Step 1: Find or create Express account for this tenant
    if (!accountId) {
      // Search for an existing account with this tenantId to avoid duplicates.
      // Skip rejected accounts — they are permanently disabled and can't be reused.
      const existing = await getStripe().accounts.list({ limit: 100 });
      const match = existing.data.find(
        (a) =>
          a.metadata?.tenantId === tenantId &&
          // Rejected accounts have charges_enabled=false AND payouts_enabled=false
          // AND details_submitted may be true. The definitive check is that a rejected
          // account will throw "account has been rejected" on any operation.
          // For safety, skip accounts that have no capabilities at all and aren't usable.
          !(a.charges_enabled === false && a.payouts_enabled === false && a.details_submitted === false && a.requirements?.disabled_reason?.includes("rejected")),
      );

      if (match) {
        accountId = match.id;
      } else {
        // Build the tenant's public URL for business_profile.url
        const tenantUrl = tenantSlug
          ? `${origin}/${tenantSlug}`
          : undefined;

        const account = await getStripe().accounts.create({
          type: "express",
          country,
          business_type: businessType,
          ...(email ? { email } : {}),
          metadata: { tenantId },
          capabilities: {
            card_payments: { requested: true },
            transfers: { requested: true },
          },
          business_profile: {
            ...(tenantName ? { name: tenantName } : {}),
            ...(tenantUrl ? { url: tenantUrl } : {}),
          },
        });
        accountId = account.id;
      }
    }

    // Step 2: Generate Account Link for onboarding
    // Use eventually_due to collect ALL requirements upfront — avoids
    // Stripe asking for more info later and interrupting the tenant.
    // Include future_requirements so upcoming Stripe changes don't cause surprise requests.
    const accountLink = await getStripe().accountLinks.create({
      account: accountId,
      refresh_url: `${origin}${returnPath}?stripe_connect=refresh&accountId=${accountId}`,
      return_url: `${origin}${returnPath}?stripe_connect=return&accountId=${accountId}`,
      type: "account_onboarding",
      collection_options: {
        fields: "eventually_due",
        future_requirements: "include",
      },
    });

    return NextResponse.json({
      accountId,
      onboardingUrl: accountLink.url,
    });
  } catch (err) {
    console.error("Stripe connect-onboarding error:", err);
    if (err instanceof Stripe.errors.StripeError) {
      return NextResponse.json({
        error: err.message,
        type: err.type,
        code: err.code,
        statusCode: err.statusCode,
      }, { status: err.statusCode || 500 });
    }
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Connect onboarding failed",
    }, { status: 500 });
  }
}

/**
 * GET /api/stripe/connect-onboarding?accountId=acct_xxx
 *
 * Retrieves the current status of a Connect account.
 * Used by the frontend to check if onboarding is complete.
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url);
    const accountId = searchParams.get("accountId");

    if (!accountId) {
      return NextResponse.json(
        { error: "Missing accountId" },
        { status: 400 },
      );
    }

    const account = await getStripe().accounts.retrieve(accountId);

    return NextResponse.json({
      stripeAccountId: account.id,
      chargesEnabled: account.charges_enabled,
      payoutsEnabled: account.payouts_enabled,
      detailsSubmitted: account.details_submitted,
      stripeAccountStatus: account.charges_enabled
        ? "active"
        : account.details_submitted
          ? "pending"
          : "onboarding",
    });
  } catch (err) {
    console.error("Stripe connect status error:", err);
    const message =
      err instanceof Stripe.errors.StripeError
        ? err.message
        : err instanceof Error
          ? err.message
          : "Failed to retrieve account status";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
