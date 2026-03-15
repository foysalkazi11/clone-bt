"use client";
import React, { useState, useEffect } from "react";
import { faSackDollar } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { TabMenu, TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { FormProvider, useForm } from "react-hook-form";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faTrash, faPen } from "@fortawesome/pro-solid-svg-icons";
import { saveEventConfig } from "utils/eventConfig";
import styles from "./page.module.scss";

const EventTabs = ["Tickets", "Donations"] as const;
const HubTabs = ["Payment", "Revenue"] as const;

interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  ageRange: string;
  color: string;
  features: string[];
  popular: boolean;
}

interface TierFormValues {
  name: string;
  description: string;
  price: string;
  ageRange: string;
  color: string;
  popular: boolean;
}

const tierFormDefaults: TierFormValues = {
  name: "",
  description: "",
  price: "0",
  ageRange: "",
  color: "#7c3aed",
  popular: false,
};

const SpaceMonetize = () => {
  const { space } = useSpace();
  const isEventSpace = space.spaceType === SpaceType.Event;
  const isHub = space.spaceType === SpaceType.All;

  const [eventTabValue, setEventTabValue] = useState<(typeof EventTabs)[number]>("Tickets");
  const [hubTabValue, setHubTabValue] = useState<(typeof HubTabs)[number]>("Payment");

  const [tiers, setTiers] = useState<TicketTier[]>([]);
  const [showTierForm, setShowTierForm] = useState(false);
  const [editingTierId, setEditingTierId] = useState<string | null>(null);
  const [featureInput, setFeatureInput] = useState("");
  const [features, setFeatures] = useState<string[]>([]);

  const [showDonorAmounts, setShowDonorAmounts] = useState(true);
  const [donationsEnabled, setDonationsEnabled] = useState(true);
  const [donorMessages, setDonorMessages] = useState(true);

  // Save monetize config to localStorage for landing page bridge
  useEffect(() => {
    if (!isEventSpace) return;
    const eventId = space.slug || space._id;
    if (!eventId) return;

    saveEventConfig(eventId, {
      monetize: {
        ticketTiers: tiers.map((t) => ({
          ...t,
          ageRange: t.ageRange || undefined,
        })),
        donationsEnabled,
        showDonorAmounts,
        donorMessages,
      },
    });
  }, [tiers, donationsEnabled, showDonorAmounts, donorMessages, isEventSpace, space.slug, space._id]);

  const tierMethods = useForm<TierFormValues>({
    defaultValues: tierFormDefaults,
  });

  const addFeature = () => {
    if (featureInput.trim()) {
      setFeatures((prev) => [...prev, featureInput.trim()]);
      setFeatureInput("");
    }
  };

  const removeFeature = (index: number) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveTier = (data: TierFormValues) => {
    const tier: TicketTier = {
      id: editingTierId || `tier-${Date.now()}`,
      name: data.name,
      description: data.description,
      price: parseFloat(data.price) || 0,
      ageRange: data.ageRange,
      color: data.color,
      features: [...features],
      popular: data.popular,
    };

    if (editingTierId) {
      setTiers((prev) => prev.map((t) => (t.id === editingTierId ? tier : t)));
    } else {
      setTiers((prev) => [...prev, tier]);
    }

    resetTierForm();
  };

  const resetTierForm = () => {
    setShowTierForm(false);
    setEditingTierId(null);
    setFeatures([]);
    setFeatureInput("");
    tierMethods.reset(tierFormDefaults);
  };

  const editTier = (tier: TicketTier) => {
    setEditingTierId(tier.id);
    setFeatures(tier.features);
    tierMethods.reset({
      name: tier.name,
      description: tier.description,
      price: tier.price.toString(),
      ageRange: tier.ageRange,
      color: tier.color,
      popular: tier.popular,
    });
    setShowTierForm(true);
  };

  const deleteTier = (id: string) => {
    setTiers((prev) => prev.filter((t) => t.id !== id));
  };

  const totalCapacity = tiers.length;
  const avgPrice =
    tiers.length > 0
      ? (tiers.reduce((sum, t) => sum + t.price, 0) / tiers.length).toFixed(0)
      : "0";

  if (isHub) {
    return (
      <SettingPageWrapper
        headerProps={{
          middleIcon: faSackDollar,
          middleText: "Monetize",
        }}
      >
        <TabMenu
          fluid
          className="mt-5 ml-5 mr-5"
          variant="outlined"
          size="normal"
          menus={HubTabs}
          value={hubTabValue}
          setTabValue={setHubTabValue}
        >
          {/* Payment Tab */}
          <TabContent id="Payment" value={hubTabValue} className="mt-8">
            <div className={styles.monetize}>
              <div className={styles.section}>
                <h3 className={styles.section__title}>Payment Integration</h3>
                <p className={styles.section__description}>
                  Connect your payment providers for this tenant. All spaces under this tenant will use these payment connections.
                </p>
                <div className={styles.donorSettings}>
                  <div className={styles.toggleRow}>
                    <div>
                      <div className={styles.toggleRow__label}>Stripe Connect</div>
                      <div className={styles.toggleRow__sublabel}>
                        Accept credit card payments via Stripe across all spaces
                      </div>
                    </div>
                    <button
                      type="button"
                      className={styles.connectButton}
                    >
                      Connect
                    </button>
                  </div>
                  <div className={styles.toggleRow}>
                    <div>
                      <div className={styles.toggleRow__label}>PayPal</div>
                      <div className={styles.toggleRow__sublabel}>
                        Accept PayPal payments across all spaces
                      </div>
                    </div>
                    <button
                      type="button"
                      className={styles.connectButton}
                    >
                      Connect
                    </button>
                  </div>
                  <div className={styles.toggleRow}>
                    <div>
                      <div className={styles.toggleRow__label}>Cash / Manual Payment</div>
                      <div className={styles.toggleRow__sublabel}>
                        Allow attendees to register and pay in person at any event
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className={styles.checkbox}
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabContent>

          {/* Revenue Tab */}
          <TabContent id="Revenue" value={hubTabValue} className="mt-8">
            <div className={styles.monetize}>
              <div className={styles.section}>
                <h3 className={styles.section__title}>Revenue Overview</h3>
                <p className={styles.section__description}>
                  Aggregated revenue across all spaces under this tenant.
                </p>
                <div className={styles.paymentSummary}>
                  <div className={styles.summaryCard}>
                    <div className={styles.summaryCard__value}>$0</div>
                    <div className={styles.summaryCard__label}>Total Revenue</div>
                  </div>
                  <div className={styles.summaryCard}>
                    <div className={styles.summaryCard__value}>0</div>
                    <div className={styles.summaryCard__label}>Transactions</div>
                  </div>
                  <div className={styles.summaryCard}>
                    <div className={styles.summaryCard__value}>0</div>
                    <div className={styles.summaryCard__label}>Active Spaces</div>
                  </div>
                </div>
              </div>
            </div>
          </TabContent>
        </TabMenu>
      </SettingPageWrapper>
    );
  }

  if (!isEventSpace) {
    return (
      <SettingPageWrapper
        headerProps={{
          middleIcon: faSackDollar,
          middleText: "Monetize",
        }}
      >
        <div className={styles.monetize}>
          <p>Monetization settings for this space.</p>
        </div>
      </SettingPageWrapper>
    );
  }

  // Event spaces: redirect to consolidated Events settings
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faSackDollar,
        middleText: "Monetize",
      }}
    >
      <div className={styles.monetize}>
        <div className={styles.section}>
          <h3 className={styles.section__title}>Ticket &amp; Donation Settings</h3>
          <p className={styles.section__description}>
            Ticket tiers and donation configuration have been consolidated into{" "}
            <strong>Events</strong> settings. Navigate to the Events page in the
            settings menu to manage your ticket tiers, pricing, features, and
            donation options.
          </p>
        </div>
      </div>
    </SettingPageWrapper>
  );

  // Original Monetize UI preserved below for reference during transition
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faSackDollar,
        middleText: "Monetize",
      }}
    >
      <TabMenu
        fluid
        className="mt-5 ml-5 mr-5"
        variant="outlined"
        size="normal"
        menus={EventTabs}
        value={eventTabValue}
        setTabValue={setEventTabValue}
      >
        {/* Tickets Tab */}
        <TabContent id="Tickets" value={eventTabValue} className="mt-8">
          <div className={styles.monetize}>
            {/* Summary */}
            <div className={styles.paymentSummary}>
              <div className={styles.summaryCard}>
                <div className={styles.summaryCard__value}>{tiers.length}</div>
                <div className={styles.summaryCard__label}>Ticket Tiers</div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryCard__value}>${avgPrice}</div>
                <div className={styles.summaryCard__label}>Avg Price</div>
              </div>
              <div className={styles.summaryCard}>
                <div className={styles.summaryCard__value}>
                  {tiers.filter((t) => t.price === 0).length}
                </div>
                <div className={styles.summaryCard__label}>Free Tiers</div>
              </div>
            </div>

            {/* Tier List */}
            <div className={styles.section}>
              <div className={styles.section__header}>
                <h3 className={styles.section__title}>Ticket Tiers</h3>
              </div>
              <p className={styles.section__description}>
                Define the ticket types available for your event.
              </p>

              {tiers.length > 0 && (
                <div className={styles.tierList}>
                  {tiers.map((tier) => (
                    <div key={tier.id} className={styles.tierCard}>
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
                            {tier.price === 0 ? "Free" : `$${tier.price}`}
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
                          onClick={() => editTier(tier)}
                        />
                        <IconButton
                          icon={faTrash}
                          size={28}
                          iconSize={14}
                          onClick={() => deleteTier(tier.id)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add/Edit Form */}
              {showTierForm ? (
                <FormProvider {...tierMethods}>
                  <div className={styles.tierForm}>
                    <div className={styles.tierForm__header}>
                      <h4>{editingTierId ? "Edit Tier" : "New Ticket Tier"}</h4>
                    </div>
                    <Textfield label="Tier Name" name="name" className="mb-3" />
                    <Textfield label="Description" name="description" className="mb-3" />
                    <div className={styles.tierForm__row}>
                      <Textfield label="Price ($)" name="price" type="number" className="mb-3" />
                      <Textfield label="Age Range" name="ageRange" className="mb-3" />
                    </div>
                    <div className={styles.tierForm__row}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <input
                          type="color"
                          value={tierMethods.watch("color")}
                          onChange={(e) => tierMethods.setValue("color", e.target.value)}
                          style={{ width: "36px", height: "36px", border: "none", cursor: "pointer" }}
                        />
                        <span style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>
                          Tier Color
                        </span>
                      </div>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.8125rem", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={tierMethods.watch("popular")}
                          onChange={(e) => tierMethods.setValue("popular", e.target.checked)}
                        />
                        Mark as Popular
                      </label>
                    </div>

                    {/* Features */}
                    <div className={styles.tierForm__features}>
                      <label style={{ fontSize: "0.8125rem", fontWeight: 500, display: "block", marginBottom: "6px" }}>
                        Included Features
                      </label>
                      {features.length > 0 && (
                        <div className={styles.tierForm__featureList}>
                          {features.map((f, i) => (
                            <span key={i} className={styles.tierForm__featureTag}>
                              {f}
                              <button type="button" onClick={() => removeFeature(i)}>
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      <div style={{ display: "flex", gap: "8px" }}>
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
                          style={{
                            flex: 1,
                            padding: "8px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--border)",
                            fontSize: "0.8125rem",
                          }}
                        />
                        <button
                          type="button"
                          onClick={addFeature}
                          style={{
                            padding: "8px 16px",
                            borderRadius: "6px",
                            border: "1px solid var(--border)",
                            background: "var(--bg-primary)",
                            cursor: "pointer",
                            fontSize: "0.8125rem",
                          }}
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    <div className={styles.tierForm__actions}>
                      <button
                        type="button"
                        onClick={tierMethods.handleSubmit(handleSaveTier)}
                        style={{
                          padding: "10px 24px",
                          borderRadius: "8px",
                          border: "none",
                          background: "var(--primary)",
                          color: "white",
                          fontWeight: 600,
                          fontSize: "0.875rem",
                          cursor: "pointer",
                        }}
                      >
                        {editingTierId ? "Update Tier" : "Save Tier"}
                      </button>
                      <button
                        type="button"
                        onClick={resetTierForm}
                        style={{
                          padding: "10px 24px",
                          borderRadius: "8px",
                          border: "1px solid var(--border)",
                          background: "transparent",
                          fontWeight: 500,
                          fontSize: "0.875rem",
                          cursor: "pointer",
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </FormProvider>
              ) : (
                <button
                  type="button"
                  className={styles.addButton}
                  onClick={() => setShowTierForm(true)}
                >
                  <Icon icon={faPlus} size={14} /> Add Ticket Tier
                </button>
              )}
            </div>
          </div>
        </TabContent>

        {/* Donations Tab */}
        <TabContent id="Donations" value={eventTabValue} className="mt-8">
          <div className={styles.monetize}>
            <div className={styles.section}>
              <h3 className={styles.section__title}>Donation Settings</h3>
              <p className={styles.section__description}>
                Configure how donations work on your event landing page.
              </p>
              <div className={styles.donorSettings}>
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
                    onChange={(e) => setDonationsEnabled(e.target.checked)}
                    style={{ width: "20px", height: "20px", cursor: "pointer" }}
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
                    onChange={(e) => setShowDonorAmounts(e.target.checked)}
                    style={{ width: "20px", height: "20px", cursor: "pointer" }}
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
                    onChange={(e) => setDonorMessages(e.target.checked)}
                    style={{ width: "20px", height: "20px", cursor: "pointer" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </TabContent>

      </TabMenu>
    </SettingPageWrapper>
  );
};

export default SpaceMonetize;
