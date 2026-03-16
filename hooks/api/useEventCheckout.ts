"use client";

import { useState, useCallback } from "react";
import { useMutation } from "@apollo/client";
import { REGISTER_FOR_EVENT, DONATE_TO_EVENT } from "@graphql/event.graphql";
import type { TicketSelection } from "data/events/types";

interface AttendeeDetail {
  firstName: string;
  lastName: string;
  type: string;
  city?: string;
  relationship?: string;
}

interface CheckoutInput {
  spaceEventId: string;
  type: "ticket" | "donation";
  amount: number; // dollars — API route converts to cents
  attendeeName: string;
  attendeeEmail: string;
  ticketTierId?: string;
  ticketTierName?: string;
  donorMessage?: string;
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
}

interface UseEventCheckoutReturn {
  initiateCheckout: (input: CheckoutInput) => Promise<CheckoutResult>;
  confirmAccess: (paymentIntentId: string, checkoutInput: CheckoutInput) => Promise<AccessResult>;
  loading: boolean;
  error: string | null;
  clearError: () => void;
}

export const useEventCheckout = (): UseEventCheckoutReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registerForEvent] = useMutation(REGISTER_FOR_EVENT);
  const [donateToEvent] = useMutation(DONATE_TO_EVENT);

  const clearError = useCallback(() => setError(null), []);

  const initiateCheckout = useCallback(
    async (input: CheckoutInput): Promise<CheckoutResult> => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/stripe/create-payment-intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to initialize payment");
        }

        return data as CheckoutResult;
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
        const res = await fetch("/api/stripe/confirm-access", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paymentIntentId }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Access verification failed");
        }

        const result = data as AccessResult;

        // Persist registration/donation to backend via GraphQL
        if (result.granted) {
          try {
            if (checkoutInput.type === "ticket") {
              await registerForEvent({
                variables: {
                  input: {
                    eventId: checkoutInput.spaceEventId,
                    name: checkoutInput.attendeeName,
                    email: checkoutInput.attendeeEmail,
                    ticketTierId: checkoutInput.ticketTierId || "",
                    ticketTierName: checkoutInput.ticketTierName || "",
                    paymentIntentId,
                    formData: checkoutInput.formData || null,
                  },
                },
              });
            } else if (checkoutInput.type === "donation") {
              await donateToEvent({
                variables: {
                  input: {
                    eventId: checkoutInput.spaceEventId,
                    name: checkoutInput.attendeeName,
                    email: checkoutInput.attendeeEmail,
                    amount: checkoutInput.amount,
                    message: checkoutInput.donorMessage || null,
                    paymentIntentId,
                  },
                },
              });
            }
          } catch (persistErr) {
            // Payment succeeded but DB persistence failed — log but don't block user
            console.error("Failed to persist registration to backend:", persistErr);
          }
        }

        return result;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Access verification failed";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [registerForEvent, donateToEvent],
  );

  return { initiateCheckout, confirmAccess, loading, error, clearError };
};
