'use client';
import { useQuery } from '@apollo/client';
import { GET_HUB_ORDERS, GET_ORDER_DETAIL } from '@graphql/shop.graphql';
import type { Order } from 'types/order.types';

export const useHubOrders = (
  tenantId: string,
  filters?: { status?: string; fulfillmentStatus?: string },
): {
  orders: Order[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_HUB_ORDERS, {
    variables: {
      tenantId,
      status: filters?.status,
      fulfillmentStatus: filters?.fulfillmentStatus,
    },
    skip: !tenantId,
    errorPolicy: 'all',
  });

  return {
    orders: (data?.getHubOrders ?? []) as Order[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

export const useOrderDetail = (orderId: string): {
  order: Order | null;
  loading: boolean;
  error: string | null;
} => {
  const { data, loading, error } = useQuery(GET_ORDER_DETAIL, {
    variables: { orderId },
    skip: !orderId,
    errorPolicy: 'all',
  });

  return {
    order: (data?.getOrderDetail ?? null) as Order | null,
    loading,
    error: error?.message ?? null,
  };
};
