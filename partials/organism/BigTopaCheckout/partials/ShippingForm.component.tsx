'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styles from '../BigTopaCheckout.module.scss';
import type { ShippingAddress } from 'types/order.types';

const schema = z.object({
  name: z.string().min(2, 'Full name is required'),
  line1: z.string().min(3, 'Street address is required'),
  line2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zip: z.string().min(5, 'ZIP code is required'),
  country: z.string().length(2, 'Use 2-letter country code').default('US'),
});

export type ShippingFormData = z.infer<typeof schema>;

interface ShippingFormProps {
  defaultValues?: Partial<ShippingFormData>;
  loading?: boolean;
  error?: string | null;
  onNext: (data: ShippingAddress) => void;
  onBack: () => void;
}

export const ShippingForm = ({
  defaultValues,
  loading,
  error,
  onNext,
  onBack,
}: ShippingFormProps): React.ReactElement => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingFormData>({
    resolver: zodResolver(schema),
    defaultValues: { country: 'US', ...defaultValues },
  });

  const onSubmit = (data: ShippingFormData): void => {
    onNext({
      name: data.name,
      line1: data.line1,
      line2: data.line2,
      city: data.city,
      state: data.state,
      zip: data.zip,
      country: data.country,
    });
  };

  return (
    <div className={styles.step}>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.field}>
          <label htmlFor="ship-name" className={styles.label}>
            Full Name
          </label>
          <input
            id="ship-name"
            type="text"
            autoComplete="shipping name"
            className={`${styles.input}${errors.name ? ` ${styles['input--error']}` : ''}`}
            {...register('name')}
          />
          {errors.name && <span className={styles.fieldError}>{errors.name.message}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="ship-line1" className={styles.label}>
            Street Address
          </label>
          <input
            id="ship-line1"
            type="text"
            autoComplete="shipping address-line1"
            className={`${styles.input}${errors.line1 ? ` ${styles['input--error']}` : ''}`}
            {...register('line1')}
          />
          {errors.line1 && <span className={styles.fieldError}>{errors.line1.message}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="ship-line2" className={styles.label}>
            Apartment, suite, etc. <span style={{ color: '#9ca3af' }}>(optional)</span>
          </label>
          <input
            id="ship-line2"
            type="text"
            autoComplete="shipping address-line2"
            className={styles.input}
            {...register('line2')}
          />
        </div>

        <div className={`${styles.field} ${styles['field--row']}`}>
          <div className={styles.field}>
            <label htmlFor="ship-city" className={styles.label}>
              City
            </label>
            <input
              id="ship-city"
              type="text"
              autoComplete="shipping address-level2"
              className={`${styles.input}${errors.city ? ` ${styles['input--error']}` : ''}`}
              {...register('city')}
            />
            {errors.city && <span className={styles.fieldError}>{errors.city.message}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="ship-state" className={styles.label}>
              State
            </label>
            <input
              id="ship-state"
              type="text"
              maxLength={2}
              autoComplete="shipping address-level1"
              className={`${styles.input}${errors.state ? ` ${styles['input--error']}` : ''}`}
              style={{ textTransform: 'uppercase' }}
              {...register('state')}
            />
            {errors.state && <span className={styles.fieldError}>{errors.state.message}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="ship-zip" className={styles.label}>
              ZIP
            </label>
            <input
              id="ship-zip"
              type="text"
              autoComplete="shipping postal-code"
              className={`${styles.input}${errors.zip ? ` ${styles['input--error']}` : ''}`}
              {...register('zip')}
            />
            {errors.zip && <span className={styles.fieldError}>{errors.zip.message}</span>}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="ship-country" className={styles.label}>
            Country
          </label>
          <input
            id="ship-country"
            type="text"
            maxLength={2}
            autoComplete="shipping country"
            className={`${styles.input}${errors.country ? ` ${styles['input--error']}` : ''}`}
            style={{ textTransform: 'uppercase' }}
            {...register('country')}
          />
          {errors.country && <span className={styles.fieldError}>{errors.country.message}</span>}
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.step__actions}>
          <button type="button" className={styles.btnOutline} onClick={onBack} disabled={loading}>
            Back
          </button>
          <button type="submit" className={styles.btnPrimary} disabled={loading}>
            {loading ? 'Processing...' : 'Continue to Payment'}
          </button>
        </div>
      </form>
    </div>
  );
};
