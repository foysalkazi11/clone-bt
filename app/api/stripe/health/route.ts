import { NextResponse } from "next/server";

/**
 * GET /api/stripe/health
 *
 * Diagnostic endpoint — verifies that Stripe env vars reach the Lambda runtime.
 * Returns which vars are set (never exposes actual values).
 * Remove or protect this endpoint once production is confirmed working.
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    STRIPE_SECRET_KEY: !!process.env.STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET: !!process.env.STRIPE_WEBHOOK_SECRET,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_APPSYNC_API_KEY: !!process.env.NEXT_PUBLIC_APPSYNC_API_KEY,
    NEXT_PUBLIC_GRAPHQL_ENDPOINT: !!process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
    nodeEnv: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
}
