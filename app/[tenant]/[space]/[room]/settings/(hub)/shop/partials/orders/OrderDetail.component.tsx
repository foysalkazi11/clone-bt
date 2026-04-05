"use client";
import React from "react";
import { useOrderDetail } from "hooks/api/useOrders";
import styles from "../../shop.module.scss";

interface OrderDetailProps {
  orderId: string;
  onBack: () => void;
}

export const OrderDetail = ({ orderId, onBack }: OrderDetailProps): React.ReactElement => {
  const { order, loading, error } = useOrderDetail(orderId);

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  if (loading) return <div className={styles.loading}>Loading order…</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!order) return <div className={styles.empty}>Order not found.</div>;

  return (
    <div className={styles.panel}>
      <button type="button" className={styles.backBtn} onClick={onBack}>
        ← Back to orders
      </button>

      <div className={styles.orderDetail}>
        <div className={styles.orderDetail__header}>
          <h2 className={styles.orderDetail__id}>
            Order #{order._id.slice(-8).toUpperCase()}
          </h2>
          <div className={styles.orderDetail__badges}>
            <span className={`${styles.statusBadge} ${styles[`statusBadge--${order.status.toLowerCase()}`]}`}>
              {order.status}
            </span>
            <span
              className={`${styles.statusBadge} ${styles[`statusBadge--${order.fulfillmentStatus.toLowerCase()}`]}`}
            >
              {order.fulfillmentStatus}
            </span>
          </div>
        </div>

        <div className={styles.orderDetail__section}>
          <h3 className={styles.orderDetail__sectionTitle}>Customer</h3>
          <p>{order.attendeeInfo.name}</p>
          <p>{order.attendeeInfo.email}</p>
        </div>

        {order.shippingAddress && (
          <div className={styles.orderDetail__section}>
            <h3 className={styles.orderDetail__sectionTitle}>Ships to</h3>
            <p>{order.shippingAddress.name}</p>
            <p>{order.shippingAddress.line1}{order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : ""}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
              {order.shippingAddress.zip}
            </p>
          </div>
        )}

        <div className={styles.orderDetail__section}>
          <h3 className={styles.orderDetail__sectionTitle}>Items</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Variant</th>
                <th>Fulfillment</th>
                <th>Qty</th>
                <th>Unit Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.productName ?? item.ticketTierName ?? "—"}</td>
                  <td>{item.variantLabel ?? "—"}</td>
                  <td>
                    {item.fulfillmentType && (
                      <span className={styles.badge}>{item.fulfillmentType}</span>
                    )}
                  </td>
                  <td>{item.quantity}</td>
                  <td>{formatPrice(item.unitPrice)}</td>
                  <td>{formatPrice(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={5} style={{ textAlign: "right", fontWeight: 700 }}>
                  Total
                </td>
                <td style={{ fontWeight: 700 }}>{formatPrice(order.subtotal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className={styles.orderDetail__section}>
          <h3 className={styles.orderDetail__sectionTitle}>Timeline</h3>
          <p>Created: {new Date(order.createdAt).toLocaleString()}</p>
          {order.confirmedAt && (
            <p>Confirmed: {new Date(order.confirmedAt).toLocaleString()}</p>
          )}
          {order.printifyOrderId && (
            <p>Printify Order ID: {order.printifyOrderId}</p>
          )}
        </div>
      </div>
    </div>
  );
};
