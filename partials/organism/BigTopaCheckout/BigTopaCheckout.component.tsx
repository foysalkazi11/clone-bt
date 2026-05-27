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
import { useTriggerPrintifyOrder } from 'hooks/api/useShop';
import { CartSummary } from './partials/CartSummary.component';
import { AttendeeForm, type AttendeeFormData } from './partials/AttendeeForm.component';
import { ShippingForm } from './partials/ShippingForm.component';
import { DeliveryStep, type DeliveryMethod } from './partials/DeliveryStep.component';
import { PaymentStep } from './partials/PaymentStep.component';
import { OrderConfirmation } from './partials/OrderConfirmation.component';
import styles from './BigTopaCheckout.module.scss';
import type { ShippingAddress } from 'types/order.types';
import type { Product } from 'types/product.types';

// ── Types ─────────────────────────────────────────────────────

type CheckoutStep = 'cart' | 'attendee' | 'delivery' | 'shipping' | 'payment' | 'confirmation';

interface ConfirmedOrder {
  orderId: string;
  items: Array<{
    type: string;
    productName?: string;
    variantLabel?: string;
    fulfillmentType?: string;
    quantity: number;
    unitPrice: number;   // cents
    subtotal: number;    // cents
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
const STEPS_WITH_DELIVERY_CHOICE: CheckoutStep[] = ['cart', 'attendee', 'delivery', 'payment', 'confirmation']; // shipping inserted dynamically if "ship" chosen
const STEPS_NO_SHIPPING: CheckoutStep[] = ['cart', 'attendee', 'payment', 'confirmation'];

// ── Component ─────────────────────────────────────────────────

const BigTopaCheckout = ({
  isOpen,
  tenantId,
  onClose,
  onSuccess,
  // relatedProducts — Phase 2 upsell, not used in MVP
}: BigTopaCheckoutProps): React.ReactElement | null => {
  const { items, requiresShipping, hasPickupChoice, total, clearCart } = useCart();
  const { initiateCheckout, confirmOrder, loading, error, clearError } = useShopCheckout();
  const { triggerOrder: triggerPrintifyOrder } = useTriggerPrintifyOrder();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [attendeeData, setAttendeeData] = useState<AttendeeFormData | null>(null);
  const [shippingData, setShippingData] = useState<ShippingAddress | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  // Flat shipping rate — max shippingRate across all SELF items in cart (cents)
  const cartShippingRate = Math.max(
    0,
    ...items
      .filter((i) => i.fulfillmentType === 'SELF' && i.shippingRate)
      .map((i) => i.shippingRate ?? 0),
  );
  const shippingCost = deliveryMethod === 'ship' ? cartShippingRate : 0;

  const stepList = requiresShipping
    ? STEPS_WITH_SHIPPING
    : hasPickupChoice
      ? STEPS_WITH_DELIVERY_CHOICE
      : STEPS_NO_SHIPPING;
  const stepIndex = stepList.indexOf(step);
  // Exclude 'confirmation' from progress dots
  const progressSteps = stepList.filter((s) => s !== 'confirmation');

  const STEP_TITLES: Record<CheckoutStep, string> = {
    cart: 'Your Cart',
    attendee: 'Contact Info',
    delivery: 'Delivery',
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
    setDeliveryMethod(null);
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
    setDeliveryMethod(null);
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

  // Attendee → Shipping | Delivery choice | Payment
  const handleAttendeeNext = async (data: AttendeeFormData): Promise<void> => {
    setAttendeeData(data);
    clearError();

    if (requiresShipping) {
      setStep('shipping');
      return;
    }

    if (hasPickupChoice) {
      setStep('delivery');
      return;
    }

    // Digital-only cart — go straight to payment
    await initiatePayment(data, undefined, 0);
  };

  // Delivery choice → Shipping form (ship) or Payment (pickup)
  const handleDeliveryNext = async (method: DeliveryMethod): Promise<void> => {
    setDeliveryMethod(method);
    clearError();

    if (method === 'ship') {
      setStep('shipping');
      return;
    }

    // Pickup — no address needed
    await initiatePayment(attendeeData!, undefined, 0);
  };

  // Shipping → initiate checkout → Payment
  const handleShippingNext = async (address: ShippingAddress): Promise<void> => {
    setShippingData(address);
    await initiatePayment(attendeeData!, address, cartShippingRate);
  };

  const initiatePayment = async (
    attendee: AttendeeFormData,
    shipping: ShippingAddress | undefined,
    flatShippingCost: number,
  ): Promise<void> => {
    try {
      const result = await initiateCheckout({
        tenantId,
        items,
        attendeeName: attendee.name,
        attendeeEmail: attendee.email,
        shippingAddress: shipping,
        shippingCost: flatShippingCost,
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
      // Fire-and-forget: submit PRINTIFY items to Printify for production
      if (items.some((i) => i.fulfillmentType === 'PRINTIFY')) {
        triggerPrintifyOrder(result.orderId).catch(() => {
          // Non-fatal — order is confirmed, Printify trigger can be retried by admin
        });
      }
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
          subtotal: i.price * i.quantity,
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

        {step === 'delivery' && (
          <DeliveryStep
            shippingRate={cartShippingRate}
            onNext={handleDeliveryNext}
            onBack={() => setStep('attendee')}
          />
        )}

        {step === 'shipping' && (
          <ShippingForm
            defaultValues={shippingData ?? undefined}
            loading={loading}
            error={error}
            onNext={handleShippingNext}
            onBack={() => setStep(hasPickupChoice ? 'delivery' : 'attendee')}
          />
        )}

        {step === 'payment' && clientSecret && (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <PaymentStep
              total={total + shippingCost}
              onSuccess={handlePaymentSuccess}
              onBack={() =>
                requiresShipping
                  ? setStep('shipping')
                  : deliveryMethod === 'ship'
                    ? setStep('shipping')
                    : hasPickupChoice
                      ? setStep('delivery')
                      : setStep('attendee')
              }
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
