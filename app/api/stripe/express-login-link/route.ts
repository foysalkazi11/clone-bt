import { NextResponse } from "next/server";
import Stripe from "stripe";

const getStripe = (): Stripe => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set in the runtime environment");
  return new Stripe(key);
};

/**
 * POST /api/stripe/express-login-link
 *
 * Generates a one-time login link for a Stripe Express connected account.
 * This gives the tenant direct access to their Express Dashboard
 * without needing to sign in with email/password.
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const { accountId } = await req.json();

    if (!accountId) {
      return NextResponse.json(
        { error: "Missing accountId" },
        { status: 400 },
      );
    }

    const loginLink = await getStripe().accounts.createLoginLink(accountId);

    return NextResponse.json({ url: loginLink.url });
  } catch (err) {
    console.error("Stripe express-login-link error:", err);
    const message =
      err instanceof Stripe.errors.StripeError
        ? err.message
        : err instanceof Error
          ? err.message
          : "Failed to create login link";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
