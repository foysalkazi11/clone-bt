'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styles from '../BigTopaCheckout.module.scss';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
});

export type AttendeeFormData = z.infer<typeof schema>;

interface AttendeeFormProps {
  defaultValues?: Partial<AttendeeFormData>;
  onNext: (data: AttendeeFormData) => void;
  onBack: () => void;
}

export const AttendeeForm = ({ defaultValues, onNext, onBack }: AttendeeFormProps): React.ReactElement => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AttendeeFormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <div className={styles.step}>
      <form className={styles.form} onSubmit={handleSubmit(onNext)} noValidate>
        <div className={styles.field}>
          <label htmlFor="attendee-name" className={styles.label}>
            Full Name
          </label>
          <input
            id="attendee-name"
            type="text"
            autoComplete="name"
            className={`${styles.input}${errors.name ? ` ${styles['input--error']}` : ''}`}
            {...register('name')}
          />
          {errors.name && <span className={styles.fieldError}>{errors.name.message}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="attendee-email" className={styles.label}>
            Email Address
          </label>
          <input
            id="attendee-email"
            type="email"
            autoComplete="email"
            className={`${styles.input}${errors.email ? ` ${styles['input--error']}` : ''}`}
            {...register('email')}
          />
          {errors.email && <span className={styles.fieldError}>{errors.email.message}</span>}
        </div>

        <div className={styles.step__actions}>
          <button type="button" className={styles.btnOutline} onClick={onBack}>
            Back
          </button>
          <button type="submit" className={styles.btnPrimary}>
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};
