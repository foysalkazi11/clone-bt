import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { faTrash } from "@fortawesome/pro-solid-svg-icons";
import { useSpace } from "context/Space.context";
import { type TEvent, formFieldDefault, formFieldTypeOptions } from "../Form.schema";
import styles from "../EventForm.module.scss";

const FIELD_TYPE_OPTIONS = formFieldTypeOptions.map((t) => ({ option: t }));

interface RegistrationProps {
  active: string;
  /** The backend event ID (if saved) — used to build the correct sharing link */
  eventId?: string | null;
}

const Registration = ({ active, eventId }: RegistrationProps) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const { space } = useSpace();

  const {
    fields: formFields,
    append: appendField,
    remove: removeField,
  } = useFieldArray<TEvent, "formFields">({ name: "formFields" });

  const tabAccessAttendees = watch("tabAccessAttendees");
  const tabAccessDonors = watch("tabAccessDonors");
  const tabAccessSchedule = watch("tabAccessSchedule");
  const tabAccessShop = watch("tabAccessShop");

  const resolvedEventId = eventId || space._id;
  const landingUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/${space.slug}/event/${resolvedEventId}`
      : `/{tenant}/event/{eventId}`;

  return (
    <TabContent id="registration" value={active}>
      <div className={styles.form}>
        {/* Registration Deadlines + Accommodation side by side */}
        <div className="row">
          <div className="col-6">
            <div className={styles.section}>
              <h3 className={styles.section__title}>Registration Deadlines</h3>
              <p className={styles.section__description}>
                Optionally set deadlines for early bird and final registration.
              </p>
              <Textfield
                label="Early Bird Deadline"
                name="registrationDeadlineEarlyBird"
                type="date"
                className="mb-3"
              />
              <Textfield
                label="Final Deadline"
                name="registrationDeadlineFinal"
                type="date"
                className="mb-3"
              />
            </div>
          </div>
          <div className="col-6">
            <div className={styles.section}>
              <h3 className={styles.section__title}>Accommodation</h3>
              <p className={styles.section__description}>
                Optional accommodation info shown on the landing page.
              </p>
              <Textarea
                label="Description"
                name="accommodation.description"
                placeholder={"e.g., Fairfield Inn & Suites\n$109/night with code MEEKS2026"}
                className="mb-3"
              />
              <Textfield
                label="Contact"
                name="accommodation.contact"
                placeholder="e.g., Aunt Margaret (555-1234)"
                className="mb-3"
              />
            </div>
          </div>
        </div>

        {/* Custom Form Fields */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Custom Registration Fields</h3>
          <p className={styles.section__description}>
            Add custom fields to the registration form that attendees fill out.
          </p>

          {formFields.map((field, index) => (
            <div key={field.id} className={styles.activityRow}>
              <div className={styles.activityRow__header}>
                <span className={styles.activityRow__time}>
                  {watch(`formFields.${index}.type`) || "Field"} — {watch(`formFields.${index}.label`) || "Untitled"}
                </span>
                <IconButton
                  icon={faTrash}
                  size={24}
                  iconSize={12}
                  onClick={() => removeField(index)}
                />
              </div>
              <div className={styles.activityRow__grid}>
                <div>
                  <label className={styles.section__label}>Field Type</label>
                  <select
                    value={watch(`formFields.${index}.type`)}
                    onChange={(e) => setValue(`formFields.${index}.type`, e.target.value as TEvent["formFields"][number]["type"])}
                    className={styles.accessItem__select}
                    style={{ width: "100%", padding: "10px 12px" }}
                  >
                    <option value="Short Textfield">Select type...</option>
                    {FIELD_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.option} value={opt.option}>
                        {opt.option}
                      </option>
                    ))}
                  </select>
                </div>
                <Textfield
                  label="Label"
                  name={`formFields.${index}.label`}
                />
              </div>
              <div style={{ marginTop: "8px" }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.8125rem",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={watch(`formFields.${index}.required`)}
                    onChange={(e) =>
                      setValue(`formFields.${index}.required`, e.target.checked)
                    }
                  />
                  Required
                </label>
              </div>

              {/* Dropdown options */}
              {watch(`formFields.${index}.type`) === "Dropdown" && (
                <DropdownOptions fieldIndex={index} />
              )}
            </div>
          ))}

          <button
            type="button"
            className={styles.addButton}
            onClick={() => appendField({ ...formFieldDefault })}
          >
            <Icon icon={faPlus} size={14} /> Add Registration Field
          </button>
        </div>

        {/* Access Control */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Access Control</h3>
          <p className={styles.section__description}>
            Control who can view specific sections of the landing page.
          </p>
          <Textfield
            label="Access Code"
            name="accessCode"
            placeholder="e.g., MFR2026"
            className="mb-4"
          />
          <div className={styles.accessGrid}>
            {([
              { label: "Attendees List", field: "tabAccessAttendees" as const, value: tabAccessAttendees },
              { label: "Donor List", field: "tabAccessDonors" as const, value: tabAccessDonors },
              { label: "Schedule", field: "tabAccessSchedule" as const, value: tabAccessSchedule },
              { label: "Shop", field: "tabAccessShop" as const, value: tabAccessShop },
            ]).map((item) => (
              <div key={item.field} className={styles.accessItem}>
                <span className={styles.accessItem__label}>{item.label}</span>
                <select
                  value={item.value}
                  onChange={(e) =>
                    setValue(item.field, e.target.value as "public" | "code" | "registered")
                  }
                  className={styles.accessItem__select}
                >
                  <option value="public">Public</option>
                  <option value="code">Access Code</option>
                  <option value="registered">Registered Only</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* SEO (collapsible) */}
        <div className={styles.section}>
          <details>
            <summary
              style={{
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "12px",
              }}
            >
              SEO Settings
            </summary>
            <p className={styles.section__description}>
              Control how your event appears in search results and social media.
            </p>
            <Textfield label="SEO Title" name="seoTitle" className="mb-4" />
            <Textarea label="Meta Description" name="seoDescription" className="mb-4" />
            <Textfield label="OG Image URL" name="ogImage" className="mb-4" />
          </details>
        </div>

        {/* Sharing */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Sharing</h3>
          <p className={styles.section__description}>
            Share this link with potential attendees.
          </p>
          <div className={styles.linkPreview}>
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            {landingUrl}
          </div>
        </div>
      </div>
    </TabContent>
  );
};

// --- Dropdown Options sub-component ---
const DropdownOptions = ({ fieldIndex }: { fieldIndex: number }) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const {
    fields: options,
    append,
    remove,
  } = useFieldArray<TEvent>({
    name: `formFields.${fieldIndex}.options` as const,
  });

  return (
    <div style={{ marginTop: "8px" }}>
      <label className={styles.section__label}>Dropdown Options</label>
      {options.map((opt, optIndex) => (
        <div
          key={opt.id}
          style={{ display: "flex", gap: "8px", marginBottom: "4px" }}
        >
          <Textfield
            label=""
            name={`formFields.${fieldIndex}.options.${optIndex}.option`}
            placeholder={`Option ${optIndex + 1}`}
          />
          <IconButton
            icon={faTrash}
            size={24}
            iconSize={12}
            onClick={() => remove(optIndex)}
          />
        </div>
      ))}
      <button
        type="button"
        className={styles.addButton}
        onClick={() => append({ option: "" })}
        style={{ marginTop: "4px" }}
      >
        <Icon icon={faPlus} size={12} /> Add Option
      </button>
    </div>
  );
};

export default Registration;
