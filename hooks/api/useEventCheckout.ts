"use client";

import { useState, useCallback } from "react";
import { useMutation } from "@apollo/client";
import {
  CREATE_PAYMENT_INTENT,
  CONFIRM_EVENT_ACCESS,
  REGISTER_FOR_EVENT,
  DONATE_TO_EVENT,
} from "@graphql/event.graphql";
import type { TicketSelection } from "data/events/types";

// AppSync API key for public (unauthenticated) mutations
const APPSYNC_API_KEY = "da2-6zuo7fy3arbmvhwidpqywpxbgq";
const publicContext = {
  headers: { "x-api-key": APPSYNC_API_KEY },
};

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
  const [registerForEvent] = useMutation(REGISTER_FOR_EVENT);
  const [donateToEvent] = useMutation(DONATE_TO_EVENT);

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
          context: publicContext,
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
    async (paymentIntentId: string, checkoutInput: CheckoutInput): Promise<AccessResult> => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await confirmEventAccess({
          variables: {
            input: { paymentIntentId },
          },
          context: publicContext,
        });

        if (!data?.confirmEventAccess) {
          throw new Error("Access verification failed");
        }

        const result = data.confirmEventAccess as AccessResult;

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
    [confirmEventAccess, registerForEvent, donateToEvent],
  );

  return { initiateCheckout, confirmAccess, loading, error, clearError };
};
