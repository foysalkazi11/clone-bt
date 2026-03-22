"use client";

import { useState, useCallback } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { usePathname } from "next/navigation";
import {
  CREATE_PAYMENT_INTENT,
  CONFIRM_EVENT_ACCESS,
} from "@graphql/event.graphql";
import { GET_TENANT } from "@graphql/tenant.graphql";
import { useTenant } from "context/Tenant.context";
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

export const useEventCheckout = (): UseEventCheckoutReturn => {
  const { id: contextTenantId } = useTenant();
  const pathname = usePathname();
  // Fallback: extract tenant slug from URL if TenantProvider isn't in scope
  // URL pattern: /{tenant}/event/{eventId} or /{tenant}/{space}/{room}/...
  const tenantId = contextTenantId || pathname?.split("/")[1] || "";

  // Read connected account from tenant record
  const { data: tenantData } = useQuery(GET_TENANT, {
    variables: { tenantId },
    skip: !tenantId,
  });

  const getConnectedAccountId = useCallback((): string | undefined => {
    const tenant = tenantData?.getATenantByTenantId;
    if (tenant?.stripeChargesEnabled && tenant?.stripeAccountId) {
      return tenant.stripeAccountId;
    }
    return undefined;
  }, [tenantData]);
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
            tenantId: tenantId || undefined,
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
    async (paymentIntentId: string, checkoutInput: CheckoutInput): Promise<AccessResult> => {
      setLoading(true);
      setError(null);

      try {
        // Try GraphQL first — backend handles registration persistence
        const { data } = await confirmEventAccess({
          variables: {
            input: { paymentIntentId },
          },
        });

        if (!data?.confirmEventAccessGlobal) {
          throw new Error("Access verification failed");
        }

        const result = data.confirmEventAccessGlobal as AccessResult;

        // confirmEventAccess handles everything: payment verification,
        // record creation, and confirmation email. No additional calls needed.

        return result;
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
