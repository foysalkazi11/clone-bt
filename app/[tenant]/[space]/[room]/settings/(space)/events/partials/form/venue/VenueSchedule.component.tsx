import React, { useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { faTrash, faChevronDown } from "@fortawesome/pro-solid-svg-icons";
import {
  type TEvent,
  locationDefault,
  scheduleDayDefault,
  activityDefault,
} from "../Form.schema";
import styles from "../EventForm.module.scss";

interface VenueScheduleProps {
  active: string;
}

const VenueSchedule = ({ active }: VenueScheduleProps) => {
  const { watch, setValue, register } = useFormContext<TEvent>();
  const eventType = watch("eventType");
  const showVenue = eventType === "in-person" || eventType === "hybrid";
  const accommodationEnabled = watch("accommodation.enabled");

  const {
    fields: locations,
    append: appendLocation,
    remove: removeLocation,
  } = useFieldArray<TEvent, "locations">({ name: "locations" });

  const {
    fields: days,
    append: appendDay,
    remove: removeDay,
  } = useFieldArray<TEvent, "schedule">({ name: "schedule" });

  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  const toggleDay = (index: number) => {
    setExpandedDay(expandedDay === index ? null : index);
  };

  return (
    <TabContent id="venue" value={active}>
      <div className={styles.form}>
        {/* Locations (in-person/hybrid only) */}
        {showVenue && (
          <div className={styles.section}>
            <h3 className={styles.section__title}>Locations</h3>
            <p className={styles.section__description}>
              Add each venue used during the event.
            </p>

            {locations.map((loc, index) => (
              <div key={loc.id} className={styles.locationCard}>
                <div className={styles.locationCard__header}>
                  <span className={styles.locationCard__number}>
                    Location {index + 1}
                  </span>
                  <IconButton
                    icon={faTrash}
                    size={24}
                    iconSize={12}
                    onClick={() => removeLocation(index)}
                  />
                </div>
                <Textfield
                  label="Name"
                  name={`locations.${index}.name`}
                  className="mb-3"
                />
                <Textfield
                  label="Address"
                  name={`locations.${index}.address`}
                  className="mb-3"
                />
                <Textfield
                  label="Google Maps Link"
                  name={`locations.${index}.directionsUrl`}
                  placeholder="https://maps.google.com/..."
                />
              </div>
            ))}

            <button
              type="button"
              className={styles.addButton}
              onClick={() => appendLocation({ ...locationDefault })}
            >
              <Icon icon={faPlus} size={14} /> Add Location
            </button>
          </div>
        )}

        {/* Accommodation (in-person/hybrid, collapsible) */}
        {showVenue && (
          <div className={styles.section}>
            <div className={styles.collapsible}>
              <button
                type="button"
                className={styles.collapsible__trigger}
                onClick={() => setValue("accommodation.enabled", !accommodationEnabled)}
              >
                <span>Accommodation Details</span>
                <input
                  type="checkbox"
                  checked={accommodationEnabled}
                  readOnly
                  style={{ width: "18px", height: "18px", cursor: "pointer" }}
                  aria-label="Enable accommodation details"
                />
              </button>
              {accommodationEnabled && (
                <div className={styles.collapsible__body}>
                  <div className={styles.accommodationGrid}>
                    <Textfield
                      label="Hotel/Venue Name"
                      name="accommodation.name"
                      className="mb-3"
                    />
                    <Textfield
                      label="Nightly Rate"
                      name="accommodation.rate"
                      placeholder="e.g., $89/night"
                      className="mb-3"
                    />
                    <Textfield
                      label="Booking Code"
                      name="accommodation.code"
                      placeholder="e.g., MEEKS2026"
                      className="mb-3"
                    />
                    <Textfield
                      label="Contact Number"
                      name="accommodation.contact"
                      className="mb-3"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Schedule */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Schedule</h3>
          <p className={styles.section__description}>
            Build your event schedule day by day. Click a day to expand and add activities.
          </p>

          {days.map((day, dayIndex) => (
            <div key={day.id} className={styles.accordion}>
              <div
                className={styles.accordion__header}
                onClick={() => toggleDay(dayIndex)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleDay(dayIndex);
                  }
                }}
              >
                <div className={styles.accordion__headerLeft}>
                  <span className={styles.accordion__emoji}>
                    {watch(`schedule.${dayIndex}.emoji`) || "📅"}
                  </span>
                  <span className={styles.accordion__dayTitle}>
                    {watch(`schedule.${dayIndex}.title`) || `Day ${dayIndex + 1}`}
                  </span>
                  <span className={styles.accordion__dayDate}>
                    {watch(`schedule.${dayIndex}.date`)}
                  </span>
                </div>
                <div className={styles.accordion__headerLeft}>
                  <IconButton
                    icon={faTrash}
                    size={24}
                    iconSize={12}
                    onClick={(e: React.MouseEvent) => {
                      e.stopPropagation();
                      removeDay(dayIndex);
                    }}
                  />
                  <Icon
                    icon={faChevronDown}
                    size={12}
                    className={`${styles.accordion__chevron} ${expandedDay === dayIndex ? styles["accordion__chevron--open"] : ""}`}
                  />
                </div>
              </div>

              {expandedDay === dayIndex && (
                <div className={styles.accordion__body}>
                  <div className="row mb-3">
                    <div className="col-4">
                      <Textfield
                        label="Day Title"
                        name={`schedule.${dayIndex}.title`}
                      />
                    </div>
                    <div className="col-3">
                      <Textfield
                        label="Date"
                        name={`schedule.${dayIndex}.date`}
                        placeholder="e.g., July 4, 2026"
                      />
                    </div>
                    <div className="col-2">
                      <Textfield
                        label="Emoji"
                        name={`schedule.${dayIndex}.emoji`}
                        placeholder="📅"
                      />
                    </div>
                    <div className="col-3">
                      <div>
                        <label className={styles.section__label}>Color</label>
                        <input
                          type="color"
                          value={watch(`schedule.${dayIndex}.color`)}
                          onChange={(e) =>
                            setValue(`schedule.${dayIndex}.color`, e.target.value)
                          }
                          className={styles.colorField__swatch}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Activities */}
                  <ActivitiesSection dayIndex={dayIndex} />
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            className={styles.addButton}
            onClick={() =>
              appendDay({
                ...scheduleDayDefault,
                day: days.length + 1,
              })
            }
          >
            <Icon icon={faPlus} size={14} /> Add Day
          </button>
        </div>
      </div>
    </TabContent>
  );
};

// --- Activities sub-component ---
const ActivitiesSection = ({ dayIndex }: { dayIndex: number }) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const {
    fields: activities,
    append,
    remove,
  } = useFieldArray<TEvent>({
    name: `schedule.${dayIndex}.activities` as const,
  });

  return (
    <div>
      <label className={styles.section__label} style={{ marginTop: "8px" }}>
        Activities
      </label>

      {activities.map((activity, actIndex) => (
        <div key={activity.id} className={styles.activityRow}>
          <div className={styles.activityRow__header}>
            <span className={styles.activityRow__time}>
              {watch(`schedule.${dayIndex}.activities.${actIndex}.timeRange`) ||
                "Time TBD"}
            </span>
            <IconButton
              icon={faTrash}
              size={24}
              iconSize={12}
              onClick={() => remove(actIndex)}
            />
          </div>
          <div className={styles.activityRow__grid}>
            <Textfield
              label="Time Range"
              name={`schedule.${dayIndex}.activities.${actIndex}.timeRange`}
              placeholder="e.g., 9:00 AM - 10:30 AM"
              className="mb-2"
            />
            <Textfield
              label="Title"
              name={`schedule.${dayIndex}.activities.${actIndex}.title`}
              className="mb-2"
            />
          </div>
          <Textfield
            label="Description"
            name={`schedule.${dayIndex}.activities.${actIndex}.description`}
            className="mb-2"
          />
        </div>
      ))}

      <button
        type="button"
        className={styles.addButton}
        onClick={() => append({ ...activityDefault })}
        style={{ marginTop: "4px" }}
      >
        <Icon icon={faPlus} size={14} /> Add Activity
      </button>
    </div>
  );
};

export default VenueSchedule;
