import { gql } from "@type/gql";

// --- Mutations ---

/**
 * Creates a Stripe Connect Express account for the tenant.
 * Backend creates the account via Stripe API and stores the ID on the Tenant.
 * Returns the account ID + hosted onboarding URL.
 */
export const CREATE_STRIPE_CONNECT_ACCOUNT = gql(`
  mutation CreateStripeConnectAccount($refreshUrl: String!, $returnUrl: String!) {
    createStripeConnectAccount(refreshUrl: $refreshUrl, returnUrl: $returnUrl) {
      accountId
      onboardingUrl
    }
  }
`);

/**
 * Gets a fresh Stripe onboarding link for an existing account
 * that hasn't completed setup yet.
 */
export const GET_STRIPE_CONNECT_ONBOARDING_LINK = gql(`
  mutation GetStripeConnectOnboardingLink($refreshUrl: String!, $returnUrl: String!) {
    getStripeConnectOnboardingLink(refreshUrl: $refreshUrl, returnUrl: $returnUrl)
  }
`);

/**
 * Gets the current Stripe Connect status for the authenticated tenant.
 * Returns account capabilities (charges, payouts, details, onboarding).
 */
export const GET_STRIPE_CONNECT_STATUS = gql(`
  mutation GetStripeConnectStatus {
    getStripeConnectStatus {
      accountId
      chargesEnabled
      payoutsEnabled
      detailsSubmitted
      onboardingComplete
    }
  }
`);
