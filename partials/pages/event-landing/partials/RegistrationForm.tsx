"use client";

import { useForm, useFieldArray, FormProvider, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { TicketSelection } from "data/events/types";
import styles from "./RegistrationForm.module.scss";

// ── Schema ──────────────────────────────────────────────────────

const attendeeSchema = z.object({
  type: z.string().min(1, "Ticket type is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  city: z.string().min(1, "City is required"),
  relationship: z.string().min(1, "Relationship is required"),
  tshirtSize: z.string().min(1, "T-shirt size is required"),
});

const registrationSchema = z.object({
  payer: z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Valid email is required"),
    phone: z.string().min(10, "Valid phone number is required"),
  }),
  attendees: z.array(attendeeSchema).min(1, "At least one attendee is required"),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

// ── Props ───────────────────────────────────────────────────────

interface RegistrationFormProps {
  selections: TicketSelection[];
  relationshipOptions: string[];
  tshirtSizes: string[];
  onBack: () => void;
  onSubmit: (data: RegistrationFormData) => void;
}

// ── Component ───────────────────────────────────────────────────

const RegistrationForm = ({
  selections,
  relationshipOptions,
  tshirtSizes,
  onBack,
  onSubmit,
}: RegistrationFormProps): React.ReactElement => {
  // Build default attendee rows from ticket selections
  const defaultAttendees = selections.flatMap((sel) =>
    Array.from({ length: sel.quantity }, () => ({
      type: sel.tierName,
      firstName: "",
      lastName: "",
      city: "",
      relationship: "",
      tshirtSize: "",
    }))
  );

  const methods = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      payer: { firstName: "", lastName: "", email: "", phone: "" },
      attendees: defaultAttendees,
    },
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = methods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "attendees",
  });

  const typeOptions = selections.map((s) => s.tierName);

  return (
    <FormProvider {...methods}>
      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {/* Back Button */}
        <button
          type="button"
          className={styles.form__backBtn}
          onClick={onBack}
        >
          ← Back to Calculator
        </button>

        {/* Payer Details */}
        <section className={styles.form__section}>
          <h3 className={styles.form__sectionTitle}>Payer Details</h3>
          <div className={styles.form__payerGrid}>
            <div className={styles.form__field}>
              <input
                {...register("payer.firstName")}
                placeholder="Payer First Name"
                className={styles.form__input}
                aria-label="Payer First Name"
              />
              {errors.payer?.firstName && (
                <span className={styles.form__error}>{errors.payer.firstName.message}</span>
              )}
            </div>
            <div className={styles.form__field}>
              <input
                {...register("payer.lastName")}
                placeholder="Payer Last Name"
                className={styles.form__input}
                aria-label="Payer Last Name"
              />
              {errors.payer?.lastName && (
                <span className={styles.form__error}>{errors.payer.lastName.message}</span>
              )}
            </div>
            <div className={styles.form__field}>
              <input
                {...register("payer.email")}
                type="email"
                placeholder="Payer Email"
                className={styles.form__input}
                aria-label="Payer Email"
              />
              {errors.payer?.email && (
                <span className={styles.form__error}>{errors.payer.email.message}</span>
              )}
            </div>
            <div className={styles.form__field}>
              <input
                {...register("payer.phone")}
                type="tel"
                placeholder="Payer Phone"
                className={styles.form__input}
                aria-label="Payer Phone"
              />
              {errors.payer?.phone && (
                <span className={styles.form__error}>{errors.payer.phone.message}</span>
              )}
            </div>
          </div>
        </section>

        {/* Attendee Details */}
        <section className={styles.form__section}>
          <h3 className={styles.form__sectionTitle}>Attendee Details</h3>

          {fields.map((field, index) => (
            <div key={field.id} className={styles.form__attendeeRow}>
              <div className={styles.form__attendeeGrid}>
                <div className={styles.form__field}>
                  <select
                    {...register(`attendees.${index}.type` as const)}
                    className={styles.form__select}
                    aria-label="Ticket Type"
                  >
                    <option value="">Type</option>
                    {typeOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.attendees?.[index]?.type && (
                    <span className={styles.form__error}>{(errors.attendees?.[index]?.type as FieldError)?.message}</span>
                  )}
                </div>
                <div className={styles.form__field}>
                  <input
                    {...register(`attendees.${index}.firstName` as const)}
                    placeholder="First Name"
                    className={styles.form__input}
                    aria-label="Attendee First Name"
                  />
                  {errors.attendees?.[index]?.firstName && (
                    <span className={styles.form__error}>{(errors.attendees?.[index]?.firstName as FieldError)?.message}</span>
                  )}
                </div>
                <div className={styles.form__field}>
                  <input
                    {...register(`attendees.${index}.lastName` as const)}
                    placeholder="Last Name"
                    className={styles.form__input}
                    aria-label="Attendee Last Name"
                  />
                  {errors.attendees?.[index]?.lastName && (
                    <span className={styles.form__error}>{(errors.attendees?.[index]?.lastName as FieldError)?.message}</span>
                  )}
                </div>
                <div className={styles.form__field}>
                  <input
                    {...register(`attendees.${index}.city` as const)}
                    placeholder="City, State"
                    className={styles.form__input}
                    aria-label="City"
                  />
                  {errors.attendees?.[index]?.city && (
                    <span className={styles.form__error}>{(errors.attendees?.[index]?.city as FieldError)?.message}</span>
                  )}
                </div>
                <div className={styles.form__field}>
                  <select
                    {...register(`attendees.${index}.relationship` as const)}
                    className={styles.form__select}
                    aria-label="Relationship"
                  >
                    <option value="">Relationship</option>
                    {relationshipOptions.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                  {errors.attendees?.[index]?.relationship && (
                    <span className={styles.form__error}>{(errors.attendees?.[index]?.relationship as FieldError)?.message}</span>
                  )}
                </div>
                <div className={styles.form__field}>
                  <select
                    {...register(`attendees.${index}.tshirtSize` as const)}
                    className={styles.form__select}
                    aria-label="T-shirt Size"
                  >
                    <option value="">T-shirt sizes</option>
                    {tshirtSizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.attendees?.[index]?.tshirtSize && (
                    <span className={styles.form__error}>{(errors.attendees?.[index]?.tshirtSize as FieldError)?.message}</span>
                  )}
                </div>
              </div>
              {fields.length > 1 && (
                <button
                  type="button"
                  className={styles.form__removeBtn}
                  onClick={() => remove(index)}
                  aria-label="Remove attendee"
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          {/* Add Button */}
          <button
            type="button"
            className={styles.form__addBtn}
            onClick={() =>
              append({
                type: typeOptions[0] || "",
                firstName: "",
                lastName: "",
                city: "",
                relationship: "",
                tshirtSize: "",
              })
            }
          >
            + ADD
          </button>
        </section>

        {/* Submit */}
        <button type="submit" className={styles.form__submitBtn}>
          SUBMIT REGISTRATION
        </button>
      </form>
    </FormProvider>
  );
};

export default RegistrationForm;
