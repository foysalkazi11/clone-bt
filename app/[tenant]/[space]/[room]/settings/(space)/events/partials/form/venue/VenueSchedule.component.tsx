import React, { useState, useRef, useEffect } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { faTrash, faChevronDown, faGripVertical } from "@fortawesome/pro-solid-svg-icons";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  type TEvent,
  locationDefault,
  scheduleDayDefault,
  activityDefault,
  timeSlotDefault,
} from "../Form.schema";
import styles from "../EventForm.module.scss";

interface VenueScheduleProps {
  active: string;
}

const VenueSchedule = ({ active }: VenueScheduleProps) => {
  const { watch, setValue, register } = useFormContext<TEvent>();
  const eventType = watch("eventType");
  const showVenue = eventType === "in-person" || eventType === "hybrid";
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

// --- Sortable Tag Chip ---
interface SortableTagChipProps {
  id: number;
  label: string;
  isEditing: boolean;
  editValue: string;
  editInputRef?: React.RefObject<HTMLInputElement>;
  onEditChange: (val: string) => void;
  onEditCommit: () => void;
  onStartEdit: () => void;
  onRemove: () => void;
}

const SortableTagChip = ({
  id,
  label,
  isEditing,
  editValue,
  editInputRef,
  onEditChange,
  onEditCommit,
  onStartEdit,
  onRemove,
}: SortableTagChipProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <span ref={setNodeRef} style={style} className={styles.featureTag}>
      <span
        className={styles.featureTag__drag}
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <Icon icon={faGripVertical} size={10} />
      </span>
      {isEditing ? (
        <input
          ref={editInputRef}
          type="text"
          value={editValue}
          onChange={(e) => onEditChange(e.target.value)}
          onBlur={onEditCommit}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); onEditCommit(); }
            if (e.key === "Escape") onEditCommit();
          }}
          className={styles.featureTag__editInput}
        />
      ) : (
        <span
          className={styles.featureTag__label}
          onClick={onStartEdit}
          title="Click to edit"
        >
          {label}
        </span>
      )}
      <button type="button" onClick={onRemove} className={styles.featureTag__remove}>
        &times;
      </button>
    </span>
  );
};

// --- Tag Input with drag-reorder + click-to-edit ---
interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder: string;
}

const TagInput = ({ tags, onChange, placeholder }: TagInputProps) => {
  const [input, setInput] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const editRef = useRef<HTMLInputElement>(null) as React.RefObject<HTMLInputElement>;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleAdd = () => {
    if (input.trim()) {
      onChange([...tags, input.trim()]);
      setInput("");
    }
  };

  const handleRemove = (i: number) => {
    onChange(tags.filter((_, idx) => idx !== i));
    if (editingIndex === i) setEditingIndex(null);
  };

  const startEdit = (i: number) => {
    setEditingIndex(i);
    setEditingValue(tags[i]);
  };

  const commitEdit = () => {
    if (editingIndex === null) return;
    const val = editingValue.trim();
    if (val) {
      onChange(tags.map((t, idx) => (idx === editingIndex ? val : t)));
    }
    setEditingIndex(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    onChange(arrayMove(tags, Number(active.id), Number(over.id)));
  };

  useEffect(() => {
    if (editingIndex !== null && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [editingIndex]);

  return (
    <div>
      {tags.length > 0 && (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={tags.map((_, i) => i)} strategy={horizontalListSortingStrategy}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "6px" }}>
              {tags.map((tag, i) => (
                <SortableTagChip
                  key={`tag-${i}`}
                  id={i}
                  label={tag}
                  isEditing={editingIndex === i}
                  editValue={editingValue}
                  editInputRef={editingIndex === i ? editRef : undefined}
                  onEditChange={setEditingValue}
                  onEditCommit={commitEdit}
                  onStartEdit={() => startEdit(i)}
                  onRemove={() => handleRemove(i)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
      <div style={{ display: "flex", gap: "6px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); handleAdd(); }
          }}
          placeholder={placeholder}
          className={styles.featureInput__field}
          style={{ flex: 1, padding: "6px 10px", fontSize: "0.8125rem" }}
        />
        <button type="button" onClick={handleAdd} className={styles.featureInput__button} style={{ padding: "6px 12px", fontSize: "0.8125rem" }}>
          Add
        </button>
      </div>
    </div>
  );
};

// --- Activities sub-component ---
const ActivitiesSection = ({ dayIndex }: { dayIndex: number }) => {
  const { watch, setValue, register } = useFormContext<TEvent>();
  const locations = watch("locations");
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

      {activities.map((activity, actIndex) => {
        const basePath = `schedule.${dayIndex}.activities.${actIndex}` as const;
        const features: string[] = watch(`${basePath}.features` as any) || [];
        const whatToBring: string[] = watch(`${basePath}.whatToBring` as any) || [];

        return (
          <div key={activity.id} className={styles.activityRow}>
            <div className={styles.activityRow__header}>
              <span className={styles.activityRow__time}>
                {watch(`${basePath}.timeRange`) || "Time TBD"}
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
                name={`${basePath}.timeRange`}
                placeholder="e.g., 9:00 AM - 10:30 AM"
                className="mb-2"
              />
              <Textfield
                label="Title"
                name={`${basePath}.title`}
                className="mb-2"
              />
            </div>
            <div className={styles.activityRow__grid}>
              <Textfield
                label="Duration Label"
                name={`${basePath}.durationLabel`}
                placeholder="e.g., 5 Hours"
                className="mb-2"
              />
              <div className="mb-2">
                <label className={styles.section__label}>Location</label>
                <select
                  value={watch(`${basePath}.locationName` as any) || ""}
                  onChange={(e) => setValue(`${basePath}.locationName` as any, e.target.value)}
                  className={styles.featureInput__field}
                  style={{ width: "100%", padding: "10px 12px" }}
                >
                  <option value="">No location</option>
                  {locations.map((loc, li) => (
                    <option key={li} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <Textfield
              label="Description"
              name={`${basePath}.description`}
              className="mb-2"
            />

            {/* Features (green checkmarks on landing page) */}
            <div className="mb-2">
              <label className={styles.section__label}>Features</label>
              <TagInput
                tags={features}
                onChange={(next) => setValue(`${basePath}.features` as any, next)}
                placeholder="e.g., Dinner Provided"
              />
            </div>

            {/* What to Bring */}
            <div className={styles.leftBorder__yellow}>
              <label className={styles.section__label}>🎒 What to Bring</label>
              <TagInput
                tags={whatToBring}
                onChange={(next) => setValue(`${basePath}.whatToBring` as any, next)}
                placeholder="e.g., Swimwear & towels"
              />
            </div>

            {/* Sub-Schedule (Activities Schedule) */}
            <div className={styles.leftBorder__blue}>
              <SubScheduleSection basePath={basePath} />
            </div>
          </div>
        );
      })}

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

// --- Sub-Schedule section within an activity ---
const SubScheduleSection = ({ basePath }: { basePath: string }) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const slots: { time: string; title: string }[] = watch(`${basePath}.subSchedule` as any) || [];

  const addSlot = () => {
    setValue(`${basePath}.subSchedule` as any, [...slots, { ...timeSlotDefault }]);
  };

  const removeSlot = (index: number) => {
    setValue(`${basePath}.subSchedule` as any, slots.filter((_, i) => i !== index));
  };

  const updateSlot = (index: number, field: "time" | "title", value: string) => {
    const updated = slots.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    setValue(`${basePath}.subSchedule` as any, updated);
  };

  return (
    <div className="mb-2">
      <label className={styles.section__label}>📋 Activities Schedule</label>
      <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
        Detailed time slots within this activity (e.g., 9:00 AM - Gates open)
      </p>

      {slots.map((slot, i) => (
        <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", alignItems: "center" }}>
          <input
            type="text"
            value={slot.time}
            onChange={(e) => updateSlot(i, "time", e.target.value)}
            placeholder="9:00 AM"
            className={styles.featureInput__field}
            style={{ width: "120px", padding: "6px 10px", fontSize: "0.8125rem" }}
          />
          <input
            type="text"
            value={slot.title}
            onChange={(e) => updateSlot(i, "title", e.target.value)}
            placeholder="Gates open, setup begins"
            className={styles.featureInput__field}
            style={{ flex: 1, padding: "6px 10px", fontSize: "0.8125rem" }}
          />
          <IconButton
            icon={faTrash}
            size={24}
            iconSize={12}
            onClick={() => removeSlot(i)}
          />
        </div>
      ))}

      <button
        type="button"
        className={styles.addButton}
        onClick={addSlot}
        style={{ marginTop: "4px", fontSize: "0.8125rem" }}
      >
        <Icon icon={faPlus} size={12} /> Add Time Slot
      </button>
    </div>
  );
};

export default VenueSchedule;
