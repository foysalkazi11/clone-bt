"use client";

import { useState } from "react";
import type { TicketTier, TicketSelection } from "data/events/types";
import styles from "./TicketCalculator.module.scss";

interface TicketCalculatorProps {
  tiers: TicketTier[];
  onContinue: (selections: TicketSelection[]) => void;
}

const TicketCalculator = ({ tiers, onContinue }: TicketCalculatorProps): React.ReactElement => {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(tiers.map((t) => [t.id, 0]))
  );

  const totalAttendees = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const totalPrice = tiers.reduce((sum, tier) => sum + tier.price * (quantities[tier.id] || 0), 0);

  const updateQuantity = (tierId: string, delta: number): void => {
    setQuantities((prev) => ({
      ...prev,
      [tierId]: Math.max(0, (prev[tierId] || 0) + delta),
    }));
  };

  const handleContinue = (): void => {
    const selections: TicketSelection[] = tiers
      .filter((tier) => quantities[tier.id] > 0)
      .map((tier) => ({
        tierId: tier.id,
        tierName: tier.name,
        quantity: quantities[tier.id],
        price: tier.price,
      }));
    onContinue(selections);
  };

  return (
    <div className={styles.calculator}>
      {/* Header with prices */}
      <div className={styles.calculator__header}>
        <h3 className={styles.calculator__title}>Attendance Cost</h3>
        <div className={styles.calculator__prices}>
          {tiers.map((tier) => (
            <span key={tier.id} className={styles.calculator__priceTag}>
              {tier.name}: ${tier.price}
            </span>
          ))}
        </div>
      </div>

      <hr className={styles.calculator__divider} />

      {/* Tier Rows */}
      <div className={styles.calculator__tiers}>
        {tiers.map((tier) => (
          <div key={tier.id} className={styles.calculator__tierRow}>
            <div className={styles.calculator__tierInfo}>
              <div className={styles.calculator__tierName}>{tier.name}</div>
              <div className={styles.calculator__tierDesc}>{tier.description}</div>
            </div>
            <div className={styles.calculator__tierPrice}>${tier.price}</div>
            <div className={styles.calculator__quantity}>
              <button
                type="button"
                className={styles.calculator__qtyBtn}
                onClick={() => updateQuantity(tier.id, -1)}
                disabled={quantities[tier.id] === 0}
                aria-label={`Decrease ${tier.name} quantity`}
              >
                −
              </button>
              <span className={styles.calculator__qtyValue}>
                {quantities[tier.id]}
              </span>
              <button
                type="button"
                className={styles.calculator__qtyBtn}
                onClick={() => updateQuantity(tier.id, 1)}
                aria-label={`Increase ${tier.name} quantity`}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Bar */}
      <div className={styles.calculator__summary}>
        <div className={styles.calculator__summaryItem}>
          <span className={styles.calculator__summaryLabel}>ATTENDEES</span>
          <span className={styles.calculator__summaryValue}>{totalAttendees}</span>
        </div>
        <div className={styles.calculator__summaryItem}>
          <span className={styles.calculator__summaryLabel}>TOTAL</span>
          <span className={styles.calculator__summaryValue}>
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <button
          type="button"
          className={styles.calculator__continueBtn}
          onClick={handleContinue}
          disabled={totalAttendees === 0}
        >
          CONTINUE
        </button>
      </div>
    </div>
  );
};

export default TicketCalculator;
