"use client";

import { useState, useCallback } from "react";
import { useMutation } from "@apollo/client";
import {
  CREATE_PAYMENT_INTENT,
  CONFIRM_EVENT_ACCESS,
} from "@graphql/event.graphql";
import type { TicketSelection } from "data/events/types";

interface AttendeeDetail {
  firstName: string;
  lastName: string;
  type: string;
  city?: string;
  relationship?: string;
  tshirtSize?: string;
}

interface CheckoutInput {
  spaceEventId: string;
  type: "ticket" | "donation";
  amount: number;
  attendeeName: string;
  attendeeEmail: string;
  ticketTierId?: string;
  ticketTierName?: string;
  donorMessage?: string;
  stripeConnectedAccountId?: string;
  selections?: TicketSelection[];
  attendees?: AttendeeDetail[];
  formData?: string;
}

interface CheckoutResult {
  clientSecret: string;
  paymentIntentId: string;
}

interface AccessResult {
  granted: boolean;
  ticketCode?: string;
  eventId?: string;
  type?: string;
  status?: string;
}

interface UseEventCheckoutReturn {
  initiateCheckout: (input: CheckoutInput) => Promise<CheckoutResult>;
  confirmAccess: (paymentIntentId: string, checkoutInput: CheckoutInput) => Promise<AccessResult>;
  loading: boolean;
  error: string | null;
  clearError: () => void;
}

/**
 * Reads the tenant's Stripe Connected Account ID from localStorage.
 * This is the pre-GraphQL bridge — once backend adds stripeAccountId
 * to the Tenant type, this can be replaced with a GQL query.
 */
const getConnectedAccountId = (): string | undefined => {
  try {
    const raw = localStorage.getItem("bigtopa_stripe_connect");
    if (!raw) return undefined;
    const data = JSON.parse(raw);
    return data.status === "active" ? data.stripeAccountId : undefined;
  } catch {
    return undefined;
  }
};

export const useEventCheckout = (): UseEventCheckoutReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createPaymentIntentGql] = useMutation(CREATE_PAYMENT_INTENT);
  const [confirmEventAccess] = useMutation(CONFIRM_EVENT_ACCESS);

  const clearError = useCallback(() => setError(null), []);

  const initiateCheckout = useCallback(
    async (input: CheckoutInput): Promise<CheckoutResult> => {
      setLoading(true);
      setError(null);

      try {
        // Resolve connected account — explicit param > localStorage
        const connectedAccountId =
          input.stripeConnectedAccountId || getConnectedAccountId();

        // Use REST API directly — it's the path that talks to Stripe.
        // Connect transfer_data requires the REST route (GraphQL/AppSync
        // doesn't pass stripeConnectedAccountId through yet).
        const res = await fetch("/api/stripe/create-payment-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            spaceEventId: input.spaceEventId,
            type: input.type,
            amount: input.amount,
            currency: "usd",
            attendeeName: input.attendeeName,
            attendeeEmail: input.attendeeEmail,
            ticketTierId: input.ticketTierId,
            donorMessage: input.donorMessage,
            stripeConnectedAccountId: connectedAccountId,
            selections: input.selections?.map((s) => ({
              tierId: s.tierId,
              tierName: s.tierName,
              quantity: s.quantity,
              price: s.price,
            })),
            attendees: input.attendees?.map((a) => ({
              firstName: a.firstName,
              lastName: a.lastName,
              type: a.type,
              city: a.city,
              relationship: a.relationship,
              tshirtSize: a.tshirtSize,
            })),
          }),
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Payment initialization failed");
        }

        const result: CheckoutResult = await res.json();
        return result;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Payment initialization failed";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const confirmAccess = useCallback(
    async (paymentIntentId: string, _checkoutInput: CheckoutInput): Promise<AccessResult> => {
      setLoading(true);
      setError(null);

      try {
        // Try GraphQL first — backend handles registration persistence
        const { data } = await confirmEventAccess({
          variables: {
            input: { paymentIntentId },
          },
        });

        if (!data?.confirmEventAccess) {
          throw new Error("Access verification failed");
        }

        return data.confirmEventAccess as AccessResult;
      } catch {
        // Fallback to REST confirm-access if GraphQL not wired
        try {
          const res = await fetch("/api/stripe/confirm-access", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ paymentIntentId }),
          });

          if (!res.ok) throw new Error("Access verification failed");
          return await res.json();
        } catch (fallbackErr) {
          const message =
            fallbackErr instanceof Error ? fallbackErr.message : "Access verification failed";
          setError(message);
          throw fallbackErr;
        }
      } finally {
        setLoading(false);
      }
    },
    [confirmEventAccess],
  );

  return { initiateCheckout, confirmAccess, loading, error, clearError };
};
