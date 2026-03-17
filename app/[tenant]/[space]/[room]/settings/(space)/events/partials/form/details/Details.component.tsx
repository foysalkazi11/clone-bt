import React, { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import DatePicker from "@atomic/atoms/Forms/datepicker/Datepicker.component";
import { type TEvent, type EventType, eventTypeOptions } from "../Form.schema";
import styles from "../EventForm.module.scss";

const TYPE_LABELS: Record<EventType, { label: string; description: string }> = {
  "in-person": { label: "In-Person", description: "Physical venue" },
  virtual: { label: "Virtual", description: "Online rooms & meetups" },
  hybrid: { label: "Hybrid", description: "Both physical & virtual" },
};

interface DetailsProps {
  active: string;
}

const Details = ({ active }: DetailsProps) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const eventType = watch("eventType");
  const startDate = watch("startDate");
  const endDate = watch("endDate");

  const durationDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const diff = new Date(endDate).getTime() - new Date(startDate).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [startDate, endDate]);

  return (
    <TabContent id="details" value={active}>
      <div className={styles.form}>
        {/* Event Identity */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Event Identity</h3>
          <p className={styles.section__description}>
            The basics — what is this event called and what is it about?
          </p>
          <Textfield label="Event Name" name="name" className="mb-4" />
          <Textfield
            label="Tagline"
            name="tagline"
            placeholder="e.g., Together Again, Stronger Than Ever"
            className="mb-4"
          />
          <Textarea label="Description" name="description" className="mb-4" />
          <div className="row">
            <div className="col-6">
              <Textfield
                label="Badge Text"
                name="badge"
                placeholder="e.g., 50th Anniversary"
                className="mb-4"
              />
            </div>
            <div className="col-6">
              <Textfield
                label="Short Location"
                name="shortLocation"
                placeholder="e.g., Jacksonville, FL"
                className="mb-4"
              />
            </div>
          </div>
        </div>

        {/* Event Dates */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Event Dates</h3>
          <p className={styles.section__description}>
            When does the event start and end?
          </p>
          <div className="row">
            <div className="col-6">
              <DatePicker name="startDate" fluid active />
            </div>
            <div className="col-6">
              <DatePicker name="endDate" fluid active />
            </div>
          </div>
          {durationDays > 0 && (
            <div className={styles.durationChip}>
              {durationDays} {durationDays === 1 ? "day" : "days"}
            </div>
          )}
        </div>

        {/* Event Type */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Event Type</h3>
          <p className={styles.section__description}>
            This controls which fields are available in other tabs.
          </p>
          <div className={styles.typeSelector} style={{ marginBottom: eventType !== "in-person" ? "1.5rem" : 0 }}>
            {eventTypeOptions.map((type) => {
              const isActive = eventType === type;
              return (
                <div
                  key={type}
                  className={`${styles.typeOption} ${isActive ? styles["typeOption--active"] : ""}`}
                  onClick={() => setValue("eventType", type)}
                  role="radio"
                  aria-checked={isActive}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setValue("eventType", type);
                    }
                  }}
                >
                  <div
                    className={`${styles.typeOption__radio} ${isActive ? styles["typeOption__radio--checked"] : ""}`}
                  />
                  <div>
                    <div className={styles.typeOption__label}>
                      {TYPE_LABELS[type].label}
                    </div>
                    <div className={styles.typeOption__sublabel}>
                      {TYPE_LABELS[type].description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {eventType !== "in-person" && (
            <div className="mt-4">
              <p className={styles.section__description}>
                When can attendees enter the virtual event space?
              </p>
              <div className="row">
                <div className="col-6">
                  <DatePicker name="enterEventDate" fluid active />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </TabContent>
  );
};

export default Details;
