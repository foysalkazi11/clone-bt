'use client';
// BigTopaCheckout — unified shop checkout modal.
// Handles product purchases only. Ticket + donation checkout stays in EventCheckout.
//
// Step flow:
//   cart → attendee → [shipping — only if requiresShipping] → payment → confirmation
//
// Phase 2 (mixed cart — ticket + product): merge with useEventCheckout into useCheckout.ts.
// Phase 2 (upsell): pass relatedProducts prop → UpsellStep renders after confirmation.
//
// Requires <CartProvider> at the rendering surface (EventShop, space shop panel).

import React, { useState, useCallback } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { stripePromise } from 'library/stripe';
import { useCart } from 'hooks/api/useCart';
import { useShopCheckout } from 'hooks/api/useShopCheckout';
import { CartSummary } from './partials/CartSummary.component';
import { AttendeeForm, type AttendeeFormData } from './partials/AttendeeForm.component';
import { ShippingForm } from './partials/ShippingForm.component';
import { PaymentStep } from './partials/PaymentStep.component';
import { OrderConfirmation } from './partials/OrderConfirmation.component';
import styles from './BigTopaCheckout.module.scss';
import type { ShippingAddress } from 'types/order.types';
import type { Product } from 'types/product.types';

// ── Types ─────────────────────────────────────────────────────

type CheckoutStep = 'cart' | 'attendee' | 'shipping' | 'payment' | 'confirmation';

interface ConfirmedOrder {
  orderId: string;
  items: Array<{
    type: string;
    productName?: string;
    variantLabel?: string;
    quantity: number;
    unitPrice: number;
  }>;
}

interface BigTopaCheckoutProps {
  isOpen: boolean;
  tenantId?: string;              // resolved server-side for Connect routing
  onClose: () => void;
  onSuccess?: (orderId: string) => void;
  // Phase 2: pass GET_SPACE_PRODUCTS result to show upsell after confirmation
  relatedProducts?: Product[];
}

// ── Step labels for progress indicator ───────────────────────

const STEPS_WITH_SHIPPING: CheckoutStep[] = ['cart', 'attendee', 'shipping', 'payment', 'confirmation'];
const STEPS_NO_SHIPPING: CheckoutStep[] = ['cart', 'attendee', 'payment', 'confirmation'];

// ── Component ─────────────────────────────────────────────────

const BigTopaCheckout = ({
  isOpen,
  tenantId,
  onClose,
  onSuccess,
  // relatedProducts — Phase 2 upsell, not used in MVP
}: BigTopaCheckoutProps): React.ReactElement | null => {
  const { items, requiresShipping, total, clearCart } = useCart();
  const { initiateCheckout, confirmOrder, loading, error, clearError } = useShopCheckout();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [attendeeData, setAttendeeData] = useState<AttendeeFormData | null>(null);
  const [shippingData, setShippingData] = useState<ShippingAddress | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const stepList = requiresShipping ? STEPS_WITH_SHIPPING : STEPS_NO_SHIPPING;
  const stepIndex = stepList.indexOf(step);
  // Exclude 'confirmation' from progress dots
  const progressSteps = stepList.filter((s) => s !== 'confirmation');

  const STEP_TITLES: Record<CheckoutStep, string> = {
    cart: 'Your Cart',
    attendee: 'Contact Info',
    shipping: 'Shipping Address',
    payment: 'Payment',
    confirmation: '',
  };

  const handleClose = useCallback((): void => {
    // Don't allow close mid-payment
    if (step === 'payment') return;
    setStep('cart');
    setAttendeeData(null);
    setShippingData(null);
    setClientSecret(null);
    setConfirmedOrder(null);
    clearError();
    onClose();
  }, [step, clearError, onClose]);

  const handleConfirmationClose = useCallback((): void => {
    clearCart();
    setStep('cart');
    setAttendeeData(null);
    setShippingData(null);
    setClientSecret(null);
    setConfirmedOrder(null);
    onSuccess?.(confirmedOrder?.orderId ?? '');
    onClose();
  }, [clearCart, confirmedOrder, onSuccess, onClose]);

  // Cart → Attendee
  const handleCartNext = (): void => {
    clearError();
    setStep('attendee');
  };

  // Attendee → Shipping or → initiate checkout → Payment
  const handleAttendeeNext = async (data: AttendeeFormData): Promise<void> => {
    setAttendeeData(data);
    clearError();

    if (requiresShipping) {
      setStep('shipping');
      return;
    }

    // No shipping required — initiate checkout now
    await initiatePayment(data, undefined);
  };

  // Shipping → initiate checkout → Payment
  const handleShippingNext = async (address: ShippingAddress): Promise<void> => {
    setShippingData(address);
    await initiatePayment(attendeeData!, address);
  };

  const initiatePayment = async (
    attendee: AttendeeFormData,
    shipping: ShippingAddress | undefined,
  ): Promise<void> => {
    try {
      const result = await initiateCheckout({
        tenantId,
        items,
        attendeeName: attendee.name,
        attendeeEmail: attendee.email,
        shippingAddress: shipping,
      });
      setClientSecret(result.clientSecret);
      setStep('payment');
    } catch {
      // Error set by hook — user sees it inline
    }
  };

  // Payment → Confirmation
  const handlePaymentSuccess = async (paymentIntentId: string): Promise<void> => {
    try {
      const result = await confirmOrder(paymentIntentId);
      setConfirmedOrder({
        orderId: result.orderId,
        items: result.items,
      });
      setStep('confirmation');
    } catch {
      // Payment went through but confirm failed — still show a success screen
      setConfirmedOrder({
        orderId: paymentIntentId,
        items: items.map((i) => ({
          type: 'product',
          productName: i.name,
          variantLabel: i.variantLabel,
          quantity: i.quantity,
          unitPrice: i.price,
        })),
      });
      setStep('confirmation');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={step !== 'payment' ? handleClose : undefined}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {step !== 'confirmation' && (
          <button
            type="button"
            className={styles.modal__close}
            onClick={handleClose}
            aria-label="Close checkout"
            disabled={step === 'payment'}
          >
            &times;
          </button>
        )}

        {step !== 'confirmation' && (
          <div className={styles.modal__header}>
            <h2 className={styles.modal__title}>{STEP_TITLES[step]}</h2>
          </div>
        )}

        {step !== 'confirmation' && progressSteps.length > 1 && (
          <div className={styles.progress} aria-hidden="true">
            {progressSteps.map((s) => (
              <div
                key={s}
                className={`${styles.progress__step}${
                  stepList.indexOf(s) <= stepIndex ? ` ${styles['progress__step--active']}` : ''
                }`}
              />
            ))}
          </div>
        )}

        {error && step !== 'payment' && (
          <div style={{ padding: '0 32px' }}>
            <div className={styles.error}>{error}</div>
          </div>
        )}

        {step === 'cart' && (
          <CartSummary onNext={handleCartNext} onClose={handleClose} />
        )}

        {step === 'attendee' && (
          <AttendeeForm
            defaultValues={attendeeData ?? undefined}
            onNext={handleAttendeeNext}
            onBack={() => setStep('cart')}
          />
        )}

        {step === 'shipping' && (
          <ShippingForm
            defaultValues={shippingData ?? undefined}
            loading={loading}
            error={error}
            onNext={handleShippingNext}
            onBack={() => setStep('attendee')}
          />
        )}

        {step === 'payment' && clientSecret && (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <PaymentStep
              total={total}
              onSuccess={handlePaymentSuccess}
              onBack={() => setStep(requiresShipping ? 'shipping' : 'attendee')}
            />
          </Elements>
        )}

        {step === 'confirmation' && confirmedOrder && (
          <OrderConfirmation
            orderId={confirmedOrder.orderId}
            items={confirmedOrder.items}
            shippingAddress={shippingData ?? undefined}
            onClose={handleConfirmationClose}
          />
        )}
      </div>
    </div>
  );
};

export default BigTopaCheckout;
