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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createPaymentIntent] = useMutation(CREATE_PAYMENT_INTENT);
  const [confirmEventAccess] = useMutation(CONFIRM_EVENT_ACCESS);

  const clearError = useCallback(() => setError(null), []);

  const initiateCheckout = useCallback(
    async (input: CheckoutInput): Promise<CheckoutResult> => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await createPaymentIntent({
          variables: {
            input: {
              spaceEventId: input.spaceEventId,
              type: input.type,
              amount: input.amount,
              currency: "usd",
              attendeeName: input.attendeeName,
              attendeeEmail: input.attendeeEmail,
              ticketTierId: input.ticketTierId,
              donorMessage: input.donorMessage,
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
              })),
            },
          },
        });

        if (!data?.createPaymentIntent) {
          throw new Error("Failed to create payment intent");
        }

        return data.createPaymentIntent as CheckoutResult;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Payment initialization failed";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [createPaymentIntent],
  );

  const confirmAccess = useCallback(
    async (paymentIntentId: string, _checkoutInput: CheckoutInput): Promise<AccessResult> => {
      setLoading(true);
      setError(null);

      try {
        // Backend handles registration/donation persistence inside confirmEventAccess
        const { data } = await confirmEventAccess({
          variables: {
            input: { paymentIntentId },
          },
        });

        if (!data?.confirmEventAccess) {
          throw new Error("Access verification failed");
        }

        return data.confirmEventAccess as AccessResult;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Access verification failed";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [confirmEventAccess],
  );

  return { initiateCheckout, confirmAccess, loading, error, clearError };
};
