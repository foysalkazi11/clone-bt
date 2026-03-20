import { NextResponse } from "next/server";

interface SaveConnectBody {
  tenantId: string;
  stripeAccountId: string;
  stripeAccountStatus: string;
  stripeChargesEnabled: boolean;
  stripePayoutsEnabled: boolean;
  stripeDetailsSubmitted: boolean;
}

/**
 * POST /api/stripe/save-connect-status
 *
 * Persists Stripe Connect status to the tenant record via AppSync.
 * Called after refreshStatus confirms account state from Stripe.
 * Uses server-side AppSync API key auth (no Cognito needed).
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: SaveConnectBody = await req.json();
    const { tenantId, stripeAccountId, stripeAccountStatus, stripeChargesEnabled, stripePayoutsEnabled, stripeDetailsSubmitted } = body;

    if (!tenantId || !stripeAccountId) {
      return NextResponse.json({ error: "Missing tenantId or stripeAccountId" }, { status: 400 });
    }

    const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
    const apiKey = process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

    if (!endpoint || !apiKey) {
      return NextResponse.json({ error: "AppSync config missing" }, { status: 500 });
    }

    const mutation = `
      mutation EditATenant($input: EditTenant!) {
        editATenant(input: $input) {
          _id
        }
      }
    `;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        query: mutation,
        variables: {
          input: {
            editId: tenantId,
            editableObject: {
              stripeAccountId,
              stripeAccountStatus,
              stripeChargesEnabled,
              stripePayoutsEnabled,
              stripeDetailsSubmitted,
              stripeOnboardingComplete: stripeChargesEnabled,
            },
          },
        },
      }),
    });

    const data = await res.json();

    if (data.errors) {
      console.error("AppSync editATenant errors:", data.errors);
      return NextResponse.json({ error: data.errors[0]?.message || "Failed to update tenant" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Save connect status error:", err);
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Failed to save connect status",
    }, { status: 500 });
  }
}
