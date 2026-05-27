"use client";

import { useMemo } from "react";
import { useForm, useFieldArray, FormProvider, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { TicketSelection, FormField } from "data/events/types";
import styles from "./RegistrationForm.module.scss";

// ── Key mapping ────────────────────────────────────────────────
// Converts field labels to stable camelCase keys.
// Known labels map to legacy keys for EventCheckout backward compatibility.

const KNOWN_KEYS: Record<string, string> = {
  "First Name": "firstName",
  "Last Name": "lastName",
  "City, State": "city",
  "Relationship": "relationship",
  "T-shirt Size": "tshirtSize",
};

function fieldToKey(label: string): string {
  if (KNOWN_KEYS[label]) return KNOWN_KEYS[label];
  return label
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .split(/\s+/)
    .map((w, i) =>
      i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(),
    )
    .join("");
}

// ── Dynamic schema builder ─────────────────────────────────────

function buildSchema(fields: FormField[]): z.ZodObject<Record<string, z.ZodTypeAny>> {
  const shape: Record<string, z.ZodTypeAny> = {
    type: z.string().min(1, "Ticket type is required"),
  };
  for (const field of fields) {
    const key = fieldToKey(field.label);
    shape[key] = field.required
      ? z.string().min(1, `${field.label} is required`)
      : z.string();
  }
  return z.object(shape);
}

// ── Props ───────────────────────────────────────────────────────

interface RegistrationFormProps {
  selections: TicketSelection[];
  formFields: FormField[];
  onBack: () => void;
  onSubmit: (data: RegistrationFormData) => void;
}

interface RegistrationFormData {
  payer: { firstName: string; lastName: string; email: string; phone: string };
  attendees: Record<string, string>[];
}

// ── Component ───────────────────────────────────────────────────

const RegistrationForm = ({
  selections,
  formFields,
  onBack,
  onSubmit,
}: RegistrationFormProps): React.ReactElement => {
  // Build zod schema from formFields
  const registrationSchema = useMemo(() => {
    const attendeeSchema = buildSchema(formFields);
    return z.object({
      payer: z.object({
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        email: z.string().email("Valid email is required"),
        phone: z.string().min(10, "Valid phone number is required"),
      }),
      attendees: z.array(attendeeSchema).min(1, "At least one attendee is required"),
    });
  }, [formFields]);

  // Build default attendee rows from ticket selections
  const defaultAttendees = useMemo(() => {
    return selections.flatMap((sel) =>
      Array.from({ length: sel.quantity }, () => {
        const row: Record<string, string> = { type: sel.tierName };
        for (const field of formFields) {
          row[fieldToKey(field.label)] = "";
        }
        return row;
      }),
    );
  }, [selections, formFields]);

  const methods = useForm({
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

  // Dynamic grid columns: ticket type (110px) + one column per form field
  const gridColumns = `110px ${formFields.map(() => "1fr").join(" ")}`;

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
          &larr; Back to Calculator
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
              <div
                className={styles.form__attendeeGrid}
                style={{ gridTemplateColumns: gridColumns }}
              >
                {/* Ticket type — always first */}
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
                  {(errors.attendees?.[index] as Record<string, FieldError> | undefined)?.type && (
                    <span className={styles.form__error}>
                      {(errors.attendees?.[index] as Record<string, FieldError>).type.message}
                    </span>
                  )}
                </div>

                {/* Dynamic fields from formFields config */}
                {formFields.map((ff) => {
                  const key = fieldToKey(ff.label);
                  const fieldError = (errors.attendees?.[index] as Record<string, FieldError> | undefined)?.[key];

                  if (ff.type === "Dropdown") {
                    return (
                      <div key={key} className={styles.form__field}>
                        <select
                          {...register(`attendees.${index}.${key}` as const)}
                          className={styles.form__select}
                          aria-label={ff.label}
                        >
                          <option value="">{ff.label}</option>
                          {ff.options.map((opt) => (
                            <option key={opt.option} value={opt.option}>{opt.option}</option>
                          ))}
                        </select>
                        {fieldError && (
                          <span className={styles.form__error}>{fieldError.message}</span>
                        )}
                      </div>
                    );
                  }

                  if (ff.type === "Long Textfield") {
                    return (
                      <div key={key} className={styles.form__field}>
                        <textarea
                          {...register(`attendees.${index}.${key}` as const)}
                          placeholder={ff.label}
                          className={styles.form__input}
                          aria-label={ff.label}
                          rows={2}
                        />
                        {fieldError && (
                          <span className={styles.form__error}>{fieldError.message}</span>
                        )}
                      </div>
                    );
                  }

                  // Short Textfield (default)
                  return (
                    <div key={key} className={styles.form__field}>
                      <input
                        {...register(`attendees.${index}.${key}` as const)}
                        placeholder={ff.label}
                        className={styles.form__input}
                        aria-label={ff.label}
                      />
                      {fieldError && (
                        <span className={styles.form__error}>{fieldError.message}</span>
                      )}
                    </div>
                  );
                })}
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
            onClick={() => {
              const row: Record<string, string> = { type: typeOptions[0] || "" };
              for (const ff of formFields) {
                row[fieldToKey(ff.label)] = "";
              }
              append(row);
            }}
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
