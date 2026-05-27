import React, { useState, useMemo, useRef, useEffect } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faTrash, faPen, faGripVertical } from "@fortawesome/pro-solid-svg-icons";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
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
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { type TEvent, type TTicketTier, ticketTierDefault, type TDonationTier, donationTierDefault } from "../Form.schema";
import { useHubCampaigns } from "hooks/api/useShop";
import { useSpace } from "context/Space.context";
import styles from "../EventForm.module.scss";

// --- Sortable Feature Chip ---
interface SortableFeatureChipProps {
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

const SortableFeatureChip = ({
  id,
  label,
  isEditing,
  editValue,
  editInputRef,
  onEditChange,
  onEditCommit,
  onStartEdit,
  onRemove,
}: SortableFeatureChipProps) => {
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
    <span
      ref={setNodeRef}
      style={style}
      className={styles.tierForm__featureTag}
    >
      <span
        className={styles.tierForm__featureDrag}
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
          className={styles.tierForm__featureEditInput}
        />
      ) : (
        <span
          className={styles.tierForm__featureLabel}
          onClick={onStartEdit}
          title="Click to edit"
        >
          {label}
        </span>
      )}
      <button type="button" onClick={onRemove}>
        &times;
      </button>
    </span>
  );
};

// --- Sortable Tier Card Wrapper ---
const SortableTierCard = ({ id, children }: { id: string; children: React.ReactNode }) => {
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
    <div ref={setNodeRef} style={style} className={styles.tierCard}>
      <span
        className={styles.tierCard__dragHandle}
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder tier"
      >
        <Icon icon={faGripVertical} size={12} />
      </span>
      {children}
    </div>
  );
};

interface TicketsAndDonationsProps {
  active: string;
  tenantId: string;
}

const TicketsAndDonations = ({ active, tenantId }: TicketsAndDonationsProps) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const { fields, append, remove, update, move } = useFieldArray<TEvent, "ticketTiers">({
    name: "ticketTiers",
  });
  const {
    fields: donationFields,
    append: appendDonation,
    remove: removeDonation,
    update: updateDonation,
    move: moveDonation,
  } = useFieldArray<TEvent, "donationTiers">({
    name: "donationTiers",
  });
  const eventType = watch("eventType");
  const donationsEnabled = watch("donationsEnabled");
  const showDonorAmounts = watch("showDonorAmounts");
  const donorMessages = watch("donorMessages");
  const shopCampaignIds = watch("shopCampaignIds");
  const shopSubtitle = watch("shopSubtitle");

  const { space } = useSpace();
  const { campaigns: hubCampaigns, loading: loadingCampaigns } = useHubCampaigns(tenantId);
  // Match what the space shop shows: this space's campaigns + hub-wide (spaceId === null)
  const activeCampaigns = hubCampaigns.filter(
    (c) => c.isPublished !== false && (c.spaceId === space._id || c.spaceId === null),
  );

  const toggleCampaign = (id: string): void => {
    const next = shopCampaignIds.includes(id)
      ? shopCampaignIds.filter((cid) => cid !== id)
      : [...shopCampaignIds, id];
    setValue("shopCampaignIds", next);
  };

  const [showTierForm, setShowTierForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Donation tier form state
  const [showDonationTierForm, setShowDonationTierForm] = useState(false);
  const [editingDonationIndex, setEditingDonationIndex] = useState<number | null>(null);
  const [donationDraft, setDonationDraft] = useState<TDonationTier>({ ...donationTierDefault });

  // Local tier form state
  const [tierDraft, setTierDraft] = useState<TTicketTier>({ ...ticketTierDefault });
  const [featureInput, setFeatureInput] = useState("");

  const showRoomAccess = eventType === "virtual" || eventType === "hybrid";

  const avgPrice = useMemo(() => {
    if (fields.length === 0) return "0";
    const total = fields.reduce((sum, t) => sum + (Number(t.price) || 0), 0);
    return (total / fields.length).toFixed(0);
  }, [fields]);

  const freeTiers = useMemo(
    () => fields.filter((t) => Number(t.price) === 0).length,
    [fields],
  );

  const openAddForm = () => {
    setTierDraft({ ...ticketTierDefault, id: `tier-${Date.now()}` });
    setFeatureInput("");
    setEditingIndex(null);
    setShowTierForm(true);
  };

  const openEditForm = (index: number) => {
    const tier = fields[index];
    setTierDraft({ ...tier });
    setFeatureInput("");
    setEditingIndex(index);
    setShowTierForm(true);
  };

  const cancelForm = () => {
    setShowTierForm(false);
    setEditingIndex(null);
  };

  const saveTier = () => {
    if (!tierDraft.name) return;
    if (editingIndex !== null) {
      update(editingIndex, tierDraft);
    } else {
      append(tierDraft);
    }
    cancelForm();
  };

  const [editingFeatureIndex, setEditingFeatureIndex] = useState<number | null>(null);
  const [editingFeatureValue, setEditingFeatureValue] = useState("");
  const editInputRef = useRef<HTMLInputElement>(null) as React.RefObject<HTMLInputElement>;

  const tierSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const featureSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleTierDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = fields.findIndex((f) => f.id === active.id);
    const newIndex = fields.findIndex((f) => f.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) move(oldIndex, newIndex);
  };

  const handleDonationDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = donationFields.findIndex((f) => f.id === active.id);
    const newIndex = donationFields.findIndex((f) => f.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) moveDonation(oldIndex, newIndex);
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setTierDraft((prev) => ({
        ...prev,
        features: [...prev.features, featureInput.trim()],
      }));
      setFeatureInput("");
    }
  };

  const removeFeature = (i: number) => {
    setTierDraft((prev) => ({
      ...prev,
      features: prev.features.filter((_, idx) => idx !== i),
    }));
    if (editingFeatureIndex === i) setEditingFeatureIndex(null);
  };

  const startEditFeature = (i: number) => {
    setEditingFeatureIndex(i);
    setEditingFeatureValue(tierDraft.features[i]);
  };

  const commitEditFeature = () => {
    if (editingFeatureIndex === null) return;
    const val = editingFeatureValue.trim();
    if (val) {
      setTierDraft((prev) => ({
        ...prev,
        features: prev.features.map((f, idx) => (idx === editingFeatureIndex ? val : f)),
      }));
    }
    setEditingFeatureIndex(null);
  };

  const handleFeatureDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = Number(active.id);
    const newIndex = Number(over.id);
    setTierDraft((prev) => ({
      ...prev,
      features: arrayMove(prev.features, oldIndex, newIndex),
    }));
  };

  useEffect(() => {
    if (editingFeatureIndex !== null && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingFeatureIndex]);

  return (
    <TabContent id="tickets" value={active}>
      <div className={styles.form}>
        {/* Summary Cards */}
        <div className={styles.summaryGrid}>
          <div className={styles.summaryCard}>
            <div className={styles.summaryCard__value}>{fields.length}</div>
            <div className={styles.summaryCard__label}>Ticket Tiers</div>
          </div>
          <div className={styles.summaryCard}>
            <div className={styles.summaryCard__value}>${avgPrice}</div>
            <div className={styles.summaryCard__label}>Avg Price</div>
          </div>
          <div className={styles.summaryCard}>
            <div className={styles.summaryCard__value}>{freeTiers}</div>
            <div className={styles.summaryCard__label}>Free Tiers</div>
          </div>
        </div>

        {/* Ticket Tiers */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Ticket Tiers</h3>
          <p className={styles.section__description}>
            Define the ticket types available for your event. Each tier can have its own pricing, features, and access level.
          </p>

          {fields.length > 0 && (
            <DndContext
              sensors={tierSensors}
              collisionDetection={closestCenter}
              onDragEnd={handleTierDragEnd}
            >
              <SortableContext
                items={fields.map((f) => f.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className={styles.tierList}>
                  {fields.map((tier, index) => (
                    <SortableTierCard key={tier.id} id={tier.id}>
                      <div
                        className={styles.tierCard__accent}
                        style={{ backgroundColor: tier.color }}
                      />
                      <div className={styles.tierCard__body}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span className={styles.tierCard__name}>{tier.name}</span>
                          {tier.popular && (
                            <span className={styles.tierCard__popular}>Popular</span>
                          )}
                        </div>
                        <div className={styles.tierCard__meta}>
                          <span className={styles.tierCard__price}>
                            {Number(tier.price) === 0 ? "Free" : `$${tier.price}`}
                          </span>
                          {tier.ageRange && <span>{tier.ageRange}</span>}
                          {tier.description && <span>{tier.description}</span>}
                        </div>
                        {tier.features.length > 0 && (
                          <div className={styles.tierCard__features}>
                            {tier.features.map((f, i) => (
                              <span key={i} className={styles.tierCard__feature}>
                                {f}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className={styles.tierCard__actions}>
                        <IconButton
                          icon={faPen}
                          size={28}
                          iconSize={14}
                          onClick={() => openEditForm(index)}
                        />
                        <IconButton
                          icon={faTrash}
                          size={28}
                          iconSize={14}
                          onClick={() => remove(index)}
                        />
                      </div>
                    </SortableTierCard>
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}

          {/* Add/Edit Form */}
          {showTierForm ? (
            <div className={styles.tierForm}>
              <div className={styles.tierForm__header}>
                <h4>{editingIndex !== null ? "Edit Tier" : "New Ticket Tier"}</h4>
              </div>
              <div className="mb-3">
                <label className={styles.section__label}>Tier Name</label>
                <input
                  type="text"
                  value={tierDraft.name}
                  onChange={(e) => setTierDraft((p) => ({ ...p, name: e.target.value }))}
                  className={styles.featureInput__field}
                  style={{ width: "100%", padding: "10px 12px" }}
                />
              </div>
              <div className="mb-3">
                <label className={styles.section__label}>Description</label>
                <textarea
                  value={tierDraft.description}
                  onChange={(e) =>
                    setTierDraft((p) => ({ ...p, description: e.target.value }))
                  }
                  className={styles.featureInput__field}
                  style={{ width: "100%", padding: "10px 12px", minHeight: "60px", resize: "vertical" }}
                />
              </div>
              <div className={styles.tierForm__row}>
                <div>
                  <label className={styles.section__label}>Price ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={tierDraft.price}
                    onChange={(e) =>
                      setTierDraft((p) => ({ ...p, price: Number(e.target.value) || 0 }))
                    }
                    className={styles.featureInput__field}
                    style={{ width: "100%", padding: "10px 12px" }}
                  />
                </div>
                <div>
                  <label className={styles.section__label}>Age Range</label>
                  <input
                    type="text"
                    value={tierDraft.ageRange || ""}
                    onChange={(e) =>
                      setTierDraft((p) => ({ ...p, ageRange: e.target.value }))
                    }
                    placeholder="e.g., 13+ or All Ages"
                    className={styles.featureInput__field}
                    style={{ width: "100%", padding: "10px 12px" }}
                  />
                </div>
              </div>
              <div className={styles.tierForm__row} style={{ marginTop: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input
                    type="color"
                    value={tierDraft.color}
                    onChange={(e) =>
                      setTierDraft((p) => ({ ...p, color: e.target.value }))
                    }
                    style={{ width: "36px", height: "36px", border: "none", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
                    Tier Color
                  </span>
                </div>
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
                    checked={tierDraft.popular}
                    onChange={(e) =>
                      setTierDraft((p) => ({ ...p, popular: e.target.checked }))
                    }
                  />
                  Mark as Popular
                </label>
              </div>

              {/* Features */}
              <div className={styles.tierForm__features}>
                <label className={styles.section__label}>Included Features</label>
                {tierDraft.features.length > 0 && (
                  <DndContext
                    sensors={featureSensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleFeatureDragEnd}
                  >
                    <SortableContext
                      items={tierDraft.features.map((_, i) => i)}
                      strategy={horizontalListSortingStrategy}
                    >
                      <div className={styles.tierForm__featureList}>
                        {tierDraft.features.map((f, i) => (
                          <SortableFeatureChip
                            key={`feature-${i}`}
                            id={i}
                            label={f}
                            isEditing={editingFeatureIndex === i}
                            editValue={editingFeatureValue}
                            editInputRef={editingFeatureIndex === i ? editInputRef : undefined}
                            onEditChange={setEditingFeatureValue}
                            onEditCommit={commitEditFeature}
                            onStartEdit={() => startEditFeature(i)}
                            onRemove={() => removeFeature(i)}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                )}
                <div className={styles.featureInput}>
                  <input
                    type="text"
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addFeature();
                      }
                    }}
                    placeholder="Add a feature..."
                    className={styles.featureInput__field}
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className={styles.featureInput__button}
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Room/Meetup Access (virtual/hybrid only) */}
              {showRoomAccess && (
                <div style={{ marginTop: "12px" }}>
                  <label className={styles.section__label}>
                    Room &amp; Meetup Access
                  </label>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
                    Select which rooms and meetups this ticket tier grants access to. (Rooms are configured in the space.)
                  </p>
                </div>
              )}

              <div className={styles.tierForm__actions}>
                <button type="button" onClick={saveTier} className={styles.btnPrimary}>
                  {editingIndex !== null ? "Update Tier" : "Save Tier"}
                </button>
                <button type="button" onClick={cancelForm} className={styles.btnOutline}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className={styles.addButton} onClick={openAddForm}>
              <Icon icon={faPlus} size={14} /> Add Ticket Tier
            </button>
          )}
        </div>

        {/* Donation Settings */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Donation Settings</h3>
          <p className={styles.section__description}>
            Configure how donations work on your event landing page.
          </p>
          <div className={styles.toggleGroup}>
            <div className={styles.toggleRow}>
              <div>
                <div className={styles.toggleRow__label}>Enable Donations</div>
                <div className={styles.toggleRow__sublabel}>
                  Allow visitors to make donations to support the event
                </div>
              </div>
              <input
                type="checkbox"
                checked={donationsEnabled}
                onChange={(e) => setValue("donationsEnabled", e.target.checked)}
                className={styles.checkbox}
                aria-label="Enable Donations"
              />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <div className={styles.toggleRow__label}>Show Donation Amounts</div>
                <div className={styles.toggleRow__sublabel}>
                  Display how much each donor contributed on the public page
                </div>
              </div>
              <input
                type="checkbox"
                checked={showDonorAmounts}
                onChange={(e) => setValue("showDonorAmounts", e.target.checked)}
                className={styles.checkbox}
                aria-label="Show Donation Amounts"
              />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <div className={styles.toggleRow__label}>Donor Messages</div>
                <div className={styles.toggleRow__sublabel}>
                  Allow donors to include a public message with their donation
                </div>
              </div>
              <input
                type="checkbox"
                checked={donorMessages}
                onChange={(e) => setValue("donorMessages", e.target.checked)}
                className={styles.checkbox}
                aria-label="Donor Messages"
              />
            </div>
          </div>
        </div>

        {/* Donation Tiers */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Donation Tiers</h3>
          <p className={styles.section__description}>
            Group donors into tiers based on donation amount. Donors are displayed under the highest tier they qualify for.
          </p>

          {donationFields.length > 0 && (
            <DndContext
              sensors={tierSensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDonationDragEnd}
            >
              <SortableContext
                items={donationFields.map((f) => f.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className={styles.tierList}>
                  {donationFields.map((tier, index) => (
                    <SortableTierCard key={tier.id} id={tier.id}>
                      <div
                        className={styles.tierCard__accent}
                        style={{ backgroundColor: tier.color }}
                      />
                      <div className={styles.tierCard__body}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontSize: "1.25rem" }}>{tier.emoji}</span>
                          <span className={styles.tierCard__name}>{tier.name}</span>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                            (${tier.minAmount}+)
                          </span>
                        </div>
                        {tier.description && (
                          <div className={styles.tierCard__meta}>
                            <span>{tier.description}</span>
                          </div>
                        )}
                      </div>
                      <div className={styles.tierCard__actions}>
                        <IconButton
                          icon={faPen}
                          size={28}
                          iconSize={14}
                          onClick={() => {
                            setDonationDraft({ ...tier });
                            setEditingDonationIndex(index);
                            setShowDonationTierForm(true);
                          }}
                        />
                        <IconButton
                          icon={faTrash}
                          size={28}
                          iconSize={14}
                          onClick={() => removeDonation(index)}
                        />
                      </div>
                    </SortableTierCard>
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}

          {showDonationTierForm ? (
            <div className={styles.tierForm}>
              <div className={styles.tierForm__header}>
                <h4>{editingDonationIndex !== null ? "Edit Donation Tier" : "New Donation Tier"}</h4>
              </div>
              <div className={styles.tierForm__row}>
                <div style={{ flex: 1 }}>
                  <label className={styles.section__label}>Tier Name</label>
                  <input
                    type="text"
                    value={donationDraft.name}
                    onChange={(e) => setDonationDraft((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Legacy Donors"
                    className={styles.featureInput__field}
                    style={{ width: "100%", padding: "10px 12px" }}
                  />
                </div>
                <div style={{ width: "80px" }}>
                  <label className={styles.section__label}>Emoji</label>
                  <input
                    type="text"
                    value={donationDraft.emoji}
                    onChange={(e) => setDonationDraft((p) => ({ ...p, emoji: e.target.value }))}
                    className={styles.featureInput__field}
                    style={{ width: "100%", padding: "10px 12px", textAlign: "center" }}
                  />
                </div>
              </div>
              <div className={styles.tierForm__row} style={{ marginTop: "12px" }}>
                <div style={{ flex: 1 }}>
                  <label className={styles.section__label}>Minimum Amount ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={donationDraft.minAmount}
                    onChange={(e) =>
                      setDonationDraft((p) => ({ ...p, minAmount: Number(e.target.value) || 0 }))
                    }
                    className={styles.featureInput__field}
                    style={{ width: "100%", padding: "10px 12px" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", paddingBottom: "4px" }}>
                  <input
                    type="color"
                    value={donationDraft.color}
                    onChange={(e) =>
                      setDonationDraft((p) => ({ ...p, color: e.target.value }))
                    }
                    style={{ width: "36px", height: "36px", border: "none", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
                    Tier Color
                  </span>
                </div>
              </div>
              <div className="mb-3" style={{ marginTop: "12px" }}>
                <label className={styles.section__label}>Description (optional)</label>
                <input
                  type="text"
                  value={donationDraft.description}
                  onChange={(e) =>
                    setDonationDraft((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="e.g., Cornerstone supporters of our family legacy"
                  className={styles.featureInput__field}
                  style={{ width: "100%", padding: "10px 12px" }}
                />
              </div>
              <div className={styles.tierForm__actions}>
                <button
                  type="button"
                  onClick={() => {
                    if (!donationDraft.name) return;
                    if (editingDonationIndex !== null) {
                      updateDonation(editingDonationIndex, donationDraft);
                    } else {
                      appendDonation({ ...donationDraft, id: `dt-${Date.now()}` });
                    }
                    setShowDonationTierForm(false);
                    setEditingDonationIndex(null);
                  }}
                  className={styles.btnPrimary}
                >
                  {editingDonationIndex !== null ? "Update Tier" : "Save Tier"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDonationTierForm(false);
                    setEditingDonationIndex(null);
                  }}
                  className={styles.btnOutline}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className={styles.addButton}
              onClick={() => {
                setDonationDraft({ ...donationTierDefault, id: `dt-${Date.now()}` });
                setEditingDonationIndex(null);
                setShowDonationTierForm(true);
              }}
            >
              <Icon icon={faPlus} size={14} /> Add Donation Tier
            </button>
          )}
        </div>
        {/* Shop Campaigns */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Swag Shop</h3>
          <p className={styles.section__description}>
            Select one or more campaigns to display on the Swag Shop tab of your event landing page. The tab is hidden when no campaigns are selected.
          </p>

          <div style={{ marginBottom: "1rem" }}>
            <label className={styles.section__label}>Shop Subtitle</label>
            <input
              type="text"
              value={shopSubtitle}
              onChange={(e) => setValue("shopSubtitle", e.target.value)}
              placeholder="e.g. Get your reunion merch!"
              className={styles.featureInput__field}
              style={{ width: "100%", padding: "10px 12px" }}
            />
          </div>

          {loadingCampaigns ? (
            <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>Loading campaigns…</p>
          ) : activeCampaigns.length === 0 ? (
            <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
              No active campaigns found for this space. Create campaigns in this space&apos;s Shop settings or in Hub Settings → Shop → Campaigns.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {activeCampaigns.map((c) => {
                const checked = shopCampaignIds.includes(c._id);
                return (
                  <label
                    key={c._id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.625rem 0.75rem",
                      borderRadius: "0.5rem",
                      border: `1px solid ${checked ? "var(--color-primary)" : "var(--border)"}`,
                      background: checked ? "color-mix(in srgb, var(--color-primary) 6%, transparent)" : undefined,
                      cursor: "pointer",
                      fontSize: "0.875rem",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCampaign(c._id)}
                      style={{ accentColor: "var(--color-primary)", width: "1rem", height: "1rem", flexShrink: 0 }}
                    />
                    <span style={{ fontWeight: checked ? 600 : 400 }}>{c.name}</span>
                    {c.discounts.length > 0 && (
                      <span style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--color-primary)", fontWeight: 600 }}>
                        {c.discounts[0].type === "percent"
                          ? `${c.discounts[0].value}% off`
                          : `$${(c.discounts[0].value / 100).toFixed(0)} off`}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          )}

          {shopCampaignIds.length > 0 && (
            <p style={{ marginTop: "0.75rem", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              {shopCampaignIds.length} campaign{shopCampaignIds.length !== 1 ? "s" : ""} selected — Swag Shop tab will be visible on your landing page.
            </p>
          )}
        </div>
      </div>
    </TabContent>
  );
};

export default TicketsAndDonations;
