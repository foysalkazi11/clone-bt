'use client';
// Handles product purchase checkout — sibling to useEventCheckout, NOT a replacement.
// useEventCheckout handles tickets + donations (DO NOT MODIFY that file).
// useShopCheckout handles product purchases only.
//
// Phase 2 (post-checkout upsell): OrderConfirmation accepts relatedProducts[] from
// GET_SPACE_PRODUCTS — rendered as "While you're here..." section. User adds items →
// CartProvider pre-populates → fresh useShopCheckout transaction. Sequential, never mixed PI.
//
// Phase 3 (mixed cart): Merge both hooks into useCheckout.ts with discriminated union input.

import { useState, useCallback } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { usePathname } from 'next/navigation';
import { CONFIRM_ORDER_GLOBAL } from '@graphql/shop.graphql';
import { GET_TENANT } from '@graphql/tenant.graphql';
import { useTenant } from 'context/Tenant.context';
import { resolveConnectedAccount } from 'utils/stripe/resolveConnectedAccount';
import type { CartItem } from 'context/Cart.context';
import type { ShippingAddress } from 'types/order.types';

interface ShopCheckoutInput {
  tenantId?: string;                        // override if known
  items: CartItem[];
  attendeeName: string;
  attendeeEmail: string;
  shippingAddress?: ShippingAddress;        // required when requiresShipping
  shippingCost?: number;                    // cents — flat rate added to order total
  stripeConnectedAccountId?: string;        // explicit override
  campaignRef?: string;                     // deployment attribution ref
}

interface ShopCheckoutResult {
  clientSecret: string;
  paymentIntentId: string;
  orderId: string;
}

interface ConfirmOrderResult {
  orderId: string;
  status: string;
  fulfillmentStatus: string;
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

interface UseShopCheckoutReturn {
  initiateCheckout: (input: ShopCheckoutInput) => Promise<ShopCheckoutResult>;
  confirmOrder: (paymentIntentId: string) => Promise<ConfirmOrderResult>;
  loading: boolean;
  error: string | null;
  clearError: () => void;
}

export const useShopCheckout = (): UseShopCheckoutReturn => {
  const { id: contextTenantId } = useTenant();
  const pathname = usePathname();
  // Best-effort tenant hint from client context.
  // On authenticated pages, TenantProvider gives the real tenantId.
  // On public pages the first URL segment may be a space slug — server resolves canonical tenant.
  const tenantIdHint = contextTenantId || pathname?.split('/')[1] || '';

  const { data: tenantData } = useQuery(GET_TENANT, {
    variables: { tenantId: tenantIdHint },
    skip: !tenantIdHint,
    errorPolicy: 'ignore',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmOrderGlobalMutation] = useMutation(CONFIRM_ORDER_GLOBAL);

  const clearError = useCallback(() => setError(null), []);

  const initiateCheckout = useCallback(
    async (input: ShopCheckoutInput): Promise<ShopCheckoutResult> => {
      setLoading(true);
      setError(null);

      try {
        const connectedAccountId =
          input.stripeConnectedAccountId || resolveConnectedAccount(tenantData);

        const res = await fetch('/api/stripe/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            tenantId: input.tenantId || tenantIdHint || undefined,
            type: 'product',
            items: input.items.map((item) => ({
              type: 'product',
              productId: item.productId,
              variantId: item.variantId,
              quantity: item.quantity,
              unitPrice: item.basePrice,   // base price — server computes discount via campaignId
              ...(item.campaignId ? { campaignId: item.campaignId } : {}),
            })),
            attendeeName: input.attendeeName,
            attendeeEmail: input.attendeeEmail,
            shippingAddress: input.shippingAddress,
            shippingCost: input.shippingCost,
            stripeConnectedAccountId: connectedAccountId,
            campaignRef: input.campaignRef,
            currency: 'usd',
          }),
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Payment initialization failed');
        }

        const result: ShopCheckoutResult = await res.json();
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Payment initialization failed';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [tenantData, tenantIdHint],
  );

  const confirmOrder = useCallback(
    async (paymentIntentId: string): Promise<ConfirmOrderResult> => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await confirmOrderGlobalMutation({
          variables: { paymentIntentId },
        });

        if (!data?.confirmOrderGlobal) {
          throw new Error('Order confirmation failed');
        }

        return data.confirmOrderGlobal as ConfirmOrderResult;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Order confirmation failed';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [confirmOrderGlobalMutation],
  );

  return { initiateCheckout, confirmOrder, loading, error, clearError };
};
