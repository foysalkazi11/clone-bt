'use client';
import React, { useState } from 'react';
import styles from '../BigTopaCheckout.module.scss';

export type DeliveryMethod = 'pickup' | 'ship';

interface DeliveryStepProps {
  onNext: (method: DeliveryMethod) => void;
  onBack: () => void;
}

export const DeliveryStep = ({ onNext, onBack }: DeliveryStepProps): React.ReactElement => {
  const [method, setMethod] = useState<DeliveryMethod>('pickup');

  return (
    <div className={styles.step}>
      <p className={styles.step__subtitle}>
        How would you like to receive your order?
      </p>

      <div className={styles.deliveryOptions}>
        <label className={`${styles.deliveryOption}${method === 'pickup' ? ` ${styles['deliveryOption--selected']}` : ''}`}>
          <input
            type="radio"
            name="deliveryMethod"
            value="pickup"
            checked={method === 'pickup'}
            onChange={() => setMethod('pickup')}
          />
          <div className={styles.deliveryOption__content}>
            <span className={styles.deliveryOption__title}>Pick up at the event</span>
            <span className={styles.deliveryOption__desc}>Collect your order on the day</span>
          </div>
        </label>

        <label className={`${styles.deliveryOption}${method === 'ship' ? ` ${styles['deliveryOption--selected']}` : ''}`}>
          <input
            type="radio"
            name="deliveryMethod"
            value="ship"
            checked={method === 'ship'}
            onChange={() => setMethod('ship')}
          />
          <div className={styles.deliveryOption__content}>
            <span className={styles.deliveryOption__title}>Ship to me</span>
            <span className={styles.deliveryOption__desc}>We'll mail your order to your address</span>
          </div>
        </label>
      </div>

      <div className={styles.step__actions}>
        <button type="button" className={styles.btnBack} onClick={onBack}>
          Back
        </button>
        <button type="button" className={styles.btnPrimary} onClick={() => onNext(method)}>
          Continue
        </button>
      </div>
    </div>
  );
};
