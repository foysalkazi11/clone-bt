/**
 * Monetize GraphQL operations — Stripe Connect onboarding & status.
 *
 * NOTE: Using graphql-tag (untyped) because these operations are new
 * and haven't been through codegen yet. After backend adds stripeAccountId
 * + stripeAccountStatus to the Tenant type, run `yarn compile` and switch
 * to: import { gql } from "@type";
 */
import gql from "graphql-tag";

// --- Mutations ---

/**
 * Creates a Stripe Connect Express account for the tenant.
 * Backend creates the account via Stripe API and stores the ID.
 * Returns the account ID so frontend can generate an onboarding link.
 */
export const CREATE_STRIPE_CONNECT_ACCOUNT = gql`
  mutation CreateStripeConnectAccount($input: CreateStripeConnectAccountInput!) {
    createStripeConnectAccount(input: $input) {
      stripeAccountId
      stripeAccountStatus
    }
  }
`;

/**
 * Updates the tenant's Stripe Connect status after webhook events.
 * Called by the webhook handler when account.updated fires.
 */
export const UPDATE_STRIPE_CONNECT_STATUS = gql`
  mutation UpdateStripeConnectStatus($input: UpdateStripeConnectStatusInput!) {
    updateStripeConnectStatus(input: $input) {
      stripeAccountId
      stripeAccountStatus
    }
  }
`;

// --- Queries ---

/**
 * Gets the current Stripe Connect status for the tenant.
 * Used by the monetize settings page to show connection state.
 */
export const GET_STRIPE_CONNECT_STATUS = gql`
  query GetStripeConnectStatus($tenantId: String!) {
    getStripeConnectStatus(tenantId: $tenantId) {
      stripeAccountId
      stripeAccountStatus
      chargesEnabled
      payoutsEnabled
      detailsSubmitted
    }
  }
`;
