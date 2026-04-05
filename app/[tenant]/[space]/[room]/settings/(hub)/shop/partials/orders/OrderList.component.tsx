"use client";
import React, { useState } from "react";
import { useHubOrders } from "hooks/api/useOrders";
import { useTenant } from "context/Tenant.context";
import { OrderDetail } from "./OrderDetail.component";
import type { OrderStatus, FulfillmentStatus } from "types/order.types";
import styles from "../../shop.module.scss";

interface OrderListProps {
  params: Params;
}

const STATUS_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

const FULFILLMENT_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "", label: "All fulfillment" },
  { value: "unfulfilled", label: "Unfulfilled" },
  { value: "partial", label: "Partial" },
  { value: "fulfilled", label: "Fulfilled" },
];

export const OrderList = ({ params }: OrderListProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [fulfillmentFilter, setFulfillmentFilter] = useState<string>("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const { orders, loading, error } = useHubOrders(tenantId, {
    status: (statusFilter as OrderStatus) || undefined,
    fulfillmentStatus: (fulfillmentFilter as FulfillmentStatus) || undefined,
  });

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  if (selectedOrderId) {
    return (
      <OrderDetail
        orderId={selectedOrderId}
        onBack={() => setSelectedOrderId(null)}
      />
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panel__toolbar}>
        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          className={styles.filterSelect}
          value={fulfillmentFilter}
          onChange={(e) => setFulfillmentFilter(e.target.value)}
          aria-label="Filter by fulfillment"
        >
          {FULFILLMENT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading orders…</div>
      ) : orders.length === 0 ? (
        <div className={styles.empty}>No orders found.</div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Fulfillment</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className={styles.table__name}>
                  #{order._id.slice(-8).toUpperCase()}
                </td>
                <td>
                  <div>{order.attendeeInfo.name}</div>
                  <div style={{ fontSize: "0.75rem", opacity: 0.7 }}>
                    {order.attendeeInfo.email}
                  </div>
                </td>
                <td>{order.items.length}</td>
                <td>{formatPrice(order.subtotal)}</td>
                <td>
                  <span
                    className={`${styles.statusBadge} ${styles[`statusBadge--${order.status.toLowerCase()}`]}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>
                  <span
                    className={`${styles.statusBadge} ${styles[`statusBadge--${order.fulfillmentStatus.toLowerCase()}`]}`}
                  >
                    {order.fulfillmentStatus}
                  </span>
                </td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className={styles.table__actions}>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={() => setSelectedOrderId(order._id)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
