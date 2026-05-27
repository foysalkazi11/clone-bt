"use client";

import React, { useState } from "react";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { stripePromise } from "library/stripe";
import { useEventCheckout } from "hooks/api/useEventCheckout";
import type { TicketSelection } from "data/events/types";
import styles from "./EventCheckout.module.scss";

// ── Types ───────────────────────────────────────────────────────

interface AttendeeDetail {
  firstName: string;
  lastName: string;
  type: string;
  city?: string;
  relationship?: string;
  tshirtSize?: string;
}

interface EventCheckoutProps {
  isOpen: boolean;
  spaceEventId: string;
  tenantId?: string; // Resolved server-side — for Connect payment routing
  type: "ticket" | "donation";
  // Ticket-specific
  selections?: TicketSelection[];
  totalAmount?: number;
  payerName?: string;
  payerEmail?: string;
  attendees?: AttendeeDetail[];
  // Donation-specific
  donationAmount?: number;
  donorName?: string;
  donorEmail?: string;
  donorMessage?: string;
  // Common
  onClose: () => void;
  onSuccess: (result: { ticketCode?: string }) => void;
}

// ── Main Component ──────────────────────────────────────────────

const EventCheckout = ({
  isOpen,
  spaceEventId,
  tenantId,
  type,
  selections,
  totalAmount,
  payerName,
  payerEmail,
  attendees,
  donationAmount,
  donorName,
  donorEmail,
  donorMessage,
  onClose,
  onSuccess,
}: EventCheckoutProps): React.ReactElement | null => {
  const { initiateCheckout, loading, error, clearError } =
    useEventCheckout();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [step, setStep] = useState<"confirm" | "payment" | "success">(
    "confirm",
  );
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const isDonation = type === "donation";
  const amount = isDonation ? donationAmount || 0 : totalAmount || 0;
  const name = isDonation ? donorName || "Anonymous" : payerName || "";
  const email = isDonation ? donorEmail || "" : payerEmail || "";

  const handleProceedToPayment = async (): Promise<void> => {
    clearError();
    try {
      const result = await initiateCheckout({
        spaceEventId,
        resolvedTenantId: tenantId,
        type,
        amount,
        attendeeName: name,
        attendeeEmail: email,
        ticketTierId: selections?.[0]?.tierId,
        donorMessage: isDonation ? donorMessage : undefined,
        selections: isDonation ? undefined : selections,
        attendees: isDonation ? undefined : attendees,
      });
      setClientSecret(result.clientSecret);
      setPaymentIntentId(result.paymentIntentId);
      setStep("payment");
    } catch {
      // Error is set by the hook
    }
  };

  const handlePaymentSuccess = (code?: string): void => {
    setTicketCode(code || null);
    setStep("success");
  };

  const handleClose = (): void => {
    setStep("confirm");
    setClientSecret(null);
    setPaymentIntentId(null);
    setTicketCode(null);
    clearError();
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.modal__close}
          onClick={handleClose}
          aria-label="Close checkout"
        >
          &times;
        </button>

        {step === "success" ? (
          <SuccessStep
            isDonation={isDonation}
            ticketCode={ticketCode}
            amount={amount}
            onClose={() => {
              onSuccess({ ticketCode: ticketCode || undefined });
              handleClose();
            }}
          />
        ) : step === "payment" && clientSecret ? (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <PaymentStep
              paymentIntentId={paymentIntentId!}
              amount={amount}
              isDonation={isDonation}
              spaceEventId={spaceEventId}
              attendeeName={name}
              attendeeEmail={email}
              ticketTierId={selections?.[0]?.tierId}
              ticketTierName={selections?.[0]?.tierName}
              donorMessage={donorMessage}
              selections={selections}
              onSuccess={handlePaymentSuccess}
            />
          </Elements>
        ) : (
          <ConfirmStep
            isDonation={isDonation}
            amount={amount}
            name={name}
            email={email}
            selections={selections}
            attendees={attendees}
            donorMessage={donorMessage}
            loading={loading}
            error={error}
            onProceed={handleProceedToPayment}
            onClose={handleClose}
          />
        )}
      </div>
    </div>
  );
};

// ── Step 1: Confirm Order ───────────────────────────────────────

interface ConfirmStepProps {
  isDonation: boolean;
  amount: number;
  name: string;
  email: string;
  selections?: TicketSelection[];
  attendees?: AttendeeDetail[];
  donorMessage?: string;
  loading: boolean;
  error: string | null;
  onProceed: () => void;
  onClose: () => void;
}

const ConfirmStep = ({
  isDonation,
  amount,
  name,
  email,
  selections,
  attendees,
  donorMessage,
  loading,
  error,
  onProceed,
  onClose,
}: ConfirmStepProps): React.ReactElement => (
  <div className={styles.step}>
    <h2 className={styles.step__title}>
      {isDonation ? "Confirm Donation" : "Confirm Order"}
    </h2>

    <div className={styles.summary}>
      {!isDonation && selections && (
        <div className={styles.summary__items}>
          {selections.map((sel) => (
            <div key={sel.tierId} className={styles.summary__row}>
              <span>
                {sel.quantity}x {sel.tierName}
              </span>
              <span>${(sel.quantity * sel.price).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}

      <div className={styles.summary__total}>
        <span>{isDonation ? "Donation" : "Total"}</span>
        <span>${amount.toLocaleString()}</span>
      </div>

      <div className={styles.summary__info}>
        <div className={styles.summary__infoRow}>
          <span className={styles.summary__label}>Name</span>
          <span>{name}</span>
        </div>
        <div className={styles.summary__infoRow}>
          <span className={styles.summary__label}>Email</span>
          <span>{email}</span>
        </div>
        {!isDonation && attendees && attendees.some((a) => a.tshirtSize) && (
          <div className={styles.summary__infoRow}>
            <span className={styles.summary__label}>T-shirt Sizes</span>
            <span>
              {attendees
                .filter((a) => a.tshirtSize)
                .map((a) => `${a.firstName}: ${a.tshirtSize}`)
                .join(", ")}
            </span>
          </div>
        )}
        {isDonation && donorMessage && (
          <div className={styles.summary__infoRow}>
            <span className={styles.summary__label}>Message</span>
            <span>{donorMessage}</span>
          </div>
        )}
      </div>
    </div>

    {error && <div className={styles.error}>{error}</div>}

    <div className={styles.step__actions}>
      <button
        type="button"
        className={styles.btnOutline}
        onClick={onClose}
        disabled={loading}
      >
        Cancel
      </button>
      <button
        type="button"
        className={styles.btnPrimary}
        onClick={onProceed}
        disabled={loading}
      >
        {loading ? "Initializing..." : `Pay $${amount.toLocaleString()}`}
      </button>
    </div>
  </div>
);

// ── Step 2: Stripe Payment ──────────────────────────────────────

interface PaymentStepProps {
  paymentIntentId: string;
  amount: number;
  isDonation: boolean;
  spaceEventId: string;
  attendeeName: string;
  attendeeEmail: string;
  ticketTierId?: string;
  ticketTierName?: string;
  donorMessage?: string;
  selections?: TicketSelection[];
  onSuccess: (ticketCode?: string) => void;
}

const PaymentStep = ({
  paymentIntentId,
  amount,
  isDonation,
  spaceEventId,
  attendeeName,
  attendeeEmail,
  ticketTierId,
  ticketTierName,
  donorMessage,
  selections,
  onSuccess,
}: PaymentStepProps): React.ReactElement => {
  const stripe = useStripe();
  const elements = useElements();
  const { confirmAccess } = useEventCheckout();
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const handleSubmit = async (
    e: React.FormEvent,
  ): Promise<void> => {
    e.preventDefault();
    if (!stripe || !elements || processing) return;

    setProcessing(true);
    setPaymentError(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.href },
      redirect: "if_required",
    });

    if (error) {
      setPaymentError(
        error.message || "Payment failed. Please try again.",
      );
      setProcessing(false);
      return;
    }

    // Payment succeeded — confirm access + persist registration/donation via GraphQL
    try {
      const grant = await confirmAccess(paymentIntentId, {
        spaceEventId,
        type: isDonation ? "donation" : "ticket",
        amount,
        attendeeName,
        attendeeEmail,
        ticketTierId,
        ticketTierName,
        donorMessage: isDonation ? donorMessage : undefined,
        selections: isDonation ? undefined : selections,
      });
      onSuccess(grant.ticketCode);
    } catch {
      // Payment went through but access confirmation failed — still show success
      onSuccess();
    }
  };

  return (
    <div className={styles.step}>
      <h2 className={styles.step__title}>Payment Details</h2>
      <p className={styles.step__subtitle}>
        {isDonation ? "Donation" : "Order total"}: ${amount.toLocaleString()}
      </p>

      <form onSubmit={handleSubmit}>
        <div className={styles.paymentElement}>
          <PaymentElement />
        </div>

        {paymentError && (
          <div className={styles.error}>{paymentError}</div>
        )}

        <button
          type="submit"
          className={styles.btnPrimary}
          disabled={!stripe || processing}
        >
          {processing
            ? "Processing..."
            : `Pay $${amount.toLocaleString()}`}
        </button>
      </form>
    </div>
  );
};

// ── Step 3: Success ─────────────────────────────────────────────

interface SuccessStepProps {
  isDonation: boolean;
  ticketCode: string | null;
  amount: number;
  onClose: () => void;
}

const SuccessStep = ({
  isDonation,
  ticketCode,
  amount,
  onClose,
}: SuccessStepProps): React.ReactElement => (
  <div className={styles.step}>
    <div className={styles.success}>
      <div className={styles.success__icon}>
        <svg
          width="48"
          height="48"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className={styles.success__title}>
        {isDonation ? "Thank You!" : "Registration Complete!"}
      </h2>
      <p className={styles.success__text}>
        {isDonation
          ? `Your $${amount.toLocaleString()} donation has been processed successfully.`
          : "Your tickets have been confirmed. You'll receive a confirmation email shortly."}
      </p>
      {ticketCode && (
        <div className={styles.success__code}>
          <span className={styles.success__codeLabel}>
            Confirmation Code
          </span>
          <span className={styles.success__codeValue}>{ticketCode}</span>
        </div>
      )}
      <button type="button" className={styles.btnPrimary} onClick={onClose}>
        Done
      </button>
    </div>
  </div>
);

export default EventCheckout;
