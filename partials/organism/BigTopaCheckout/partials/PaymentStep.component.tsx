'use client';
import React, { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import styles from '../BigTopaCheckout.module.scss';

interface PaymentStepProps {
  total: number;       // cents
  onSuccess: (paymentIntentId: string) => void;
  onBack: () => void;
}

export const PaymentStep = ({ total, onSuccess, onBack }: PaymentStepProps): React.ReactElement => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    if (!stripe || !elements || processing) return;

    setProcessing(true);
    setPaymentError(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: window.location.href },
      redirect: 'if_required',
    });

    if (error) {
      setPaymentError(error.message || 'Payment failed. Please try again.');
      setProcessing(false);
      return;
    }

    if (paymentIntent?.id) {
      onSuccess(paymentIntent.id);
    } else {
      setPaymentError('Payment was processed but could not be confirmed. Please contact support.');
      setProcessing(false);
    }
  };

  return (
    <div className={styles.step}>
      <form onSubmit={handleSubmit}>
        <div className={styles.paymentElement}>
          <PaymentElement />
        </div>

        {paymentError && <div className={styles.error}>{paymentError}</div>}

        <div className={styles.step__actions}>
          <button
            type="button"
            className={styles.btnOutline}
            onClick={onBack}
            disabled={processing}
          >
            Back
          </button>
          <button
            type="submit"
            className={styles.btnPrimary}
            disabled={!stripe || processing}
          >
            {processing ? 'Processing...' : `Pay ${formatPrice(total)}`}
          </button>
        </div>
      </form>
    </div>
  );
};
