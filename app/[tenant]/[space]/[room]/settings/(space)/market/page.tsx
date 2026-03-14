"use client";
import React, { useState, useEffect, useCallback } from "react";
import { faMegaphone } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { TabMenu, TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import ImageUpload from "@atomic/organism/Upload/ImageUpload/ImageUpload.component";
import { FormProvider, useForm } from "react-hook-form";
import { saveEventConfig, STAT_TOKENS } from "utils/eventConfig";
import styles from "./page.module.scss";

const Tabs = ["Landing Page", "SEO", "Sharing"] as const;

interface LandingPageFormValues {
  eventName: string;
  tagline: string;
  badge: string;
  shortLocation: string;
  heroImage: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  heroGradient: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  stat3Label: string;
  stat3Value: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
}

const defaultValues: LandingPageFormValues = {
  eventName: "",
  tagline: "",
  badge: "",
  shortLocation: "",
  heroImage: "",
  primaryColor: "#7c3aed",
  secondaryColor: "#a855f7",
  accentColor: "#fbbf24",
  heroGradient: "linear-gradient(135deg, rgba(124,58,237,0.8), rgba(168,85,247,0.6))",
  stat1Label: "Attendees",
  stat1Value: "0",
  stat2Label: "Days",
  stat2Value: "0",
  stat3Label: "Activities",
  stat3Value: "0",
  seoTitle: "",
  seoDescription: "",
  ogImage: "",
};

const SpaceMarket = () => {
  const [tabValue, setTabValue] = useState<(typeof Tabs)[number]>("Landing Page");
  const { space } = useSpace();
  const isEventSpace = space.spaceType === SpaceType.Event;

  const methods = useForm<LandingPageFormValues>({
    defaultValues: {
      ...defaultValues,
      eventName: space.name || "",
    },
  });

  const watchedValues = methods.watch();

  // Convert uploaded File to base64 data URL for localStorage bridge
  const handleHeroImageChange = useCallback(
    (image: File | string | null) => {
      if (!image) {
        methods.setValue("heroImage", "");
        return;
      }
      if (typeof image === "string") {
        methods.setValue("heroImage", image);
        return;
      }
      // Convert File to base64 data URL so it survives localStorage
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          methods.setValue("heroImage", reader.result);
        }
      };
      reader.readAsDataURL(image);
    },
    [methods],
  );

  // Save market config to localStorage for landing page bridge
  useEffect(() => {
    if (!isEventSpace) return;
    const eventId = space.slug || space._id;
    if (!eventId) return;

    saveEventConfig(eventId, {
      market: {
        eventName: watchedValues.eventName || undefined,
        tagline: watchedValues.tagline || undefined,
        badge: watchedValues.badge || undefined,
        shortLocation: watchedValues.shortLocation || undefined,
        heroImage: watchedValues.heroImage || undefined,
        theme: {
          primary: watchedValues.primaryColor,
          secondary: watchedValues.secondaryColor,
          accent: watchedValues.accentColor,
          heroGradient: watchedValues.heroGradient,
        },
        stats: [
          { label: watchedValues.stat1Label, value: watchedValues.stat1Value },
          { label: watchedValues.stat2Label, value: watchedValues.stat2Value },
          { label: watchedValues.stat3Label, value: watchedValues.stat3Value },
        ].filter((s) => s.label && s.value),
        seo: {
          title: watchedValues.seoTitle || undefined,
          description: watchedValues.seoDescription || undefined,
          ogImage: watchedValues.ogImage || undefined,
        },
      },
    });
  }, [watchedValues, isEventSpace, space.slug, space._id]);

  if (!isEventSpace) {
    return (
      <SettingPageWrapper
        headerProps={{
          middleIcon: faMegaphone,
          middleText: "Market",
        }}
      >
        <div className={styles.market}>
          <p>Marketing settings for this space.</p>
        </div>
      </SettingPageWrapper>
    );
  }

  // Event spaces: redirect to consolidated Events settings
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faMegaphone,
        middleText: "Market",
      }}
    >
      <div className={styles.market}>
        <div className={styles.section}>
          <h3 className={styles.section__title}>Landing Page Settings</h3>
          <p className={styles.section__description}>
            Event landing page configuration has been consolidated into{" "}
            <strong>Events</strong> settings. Navigate to the Events page in the
            settings menu to configure your landing page, theme, hero image,
            stats bar, SEO, and sharing options.
          </p>
        </div>
      </div>
    </SettingPageWrapper>
  );

  // Original Market UI preserved below for reference during transition
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faMegaphone,
        middleText: "Market",
      }}
    >
      <FormProvider {...methods}>
        <TabMenu
          fluid
          className="mt-5 ml-5 mr-5"
          variant="outlined"
          size="normal"
          menus={Tabs}
          value={tabValue}
          setTabValue={setTabValue}
        >
          {/* Landing Page Tab */}
          <TabContent id="Landing Page" value={tabValue} className="mt-8">
            <div className={styles.market}>
              {/* Hero Preview */}
              <div className={styles.section}>
                <div className={styles.section__header}>
                  <h3 className={styles.section__title}>Hero Preview</h3>
                </div>
                <div
                  className={`${styles.heroPreview} ${!watchedValues.heroImage ? styles.heroPreview__empty : ""}`}
                  style={
                    watchedValues.heroImage
                      ? {
                          backgroundImage: `${watchedValues.heroGradient}, url(${watchedValues.heroImage})`,
                        }
                      : {
                          background: watchedValues.heroGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        }
                  }
                >
                  <div className={styles.heroPreview__overlay}>
                    <div className={styles.heroPreview__title}>
                      {watchedValues.eventName || "Event Name"}
                    </div>
                    <div className={styles.heroPreview__tagline}>
                      {watchedValues.tagline || "Your event tagline here"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div className={styles.section}>
                <h3 className={styles.section__title}>Event Details</h3>
                <p className={styles.section__description}>
                  Configure how your event appears on the landing page.
                </p>
                <Textfield label="Event Name" name="eventName" className="mb-4" />
                <Textfield label="Tagline" name="tagline" className="mb-4" />
                <div className="row">
                  <div className="col-6">
                    <Textfield label="Badge Text" name="badge" className="mb-4" />
                  </div>
                  <div className="col-6">
                    <Textfield label="Short Location" name="shortLocation" className="mb-4" />
                  </div>
                </div>
                <div className="mb-4">
                  <label className={styles.section__label}>Hero Background Image</label>
                  <ImageUpload
                    existingImage={watchedValues.heroImage || null}
                    onImageChange={handleHeroImageChange}
                    maxSizeMB={5}
                  />
                </div>
              </div>

              {/* Theme Colors */}
              <div className={styles.section}>
                <h3 className={styles.section__title}>Theme Colors</h3>
                <p className={styles.section__description}>
                  Customize the color scheme for your event landing page.
                </p>
                <div className={styles.colorGrid}>
                  <div className={styles.colorField}>
                    <input
                      type="color"
                      className={styles.colorField__swatch}
                      value={watchedValues.primaryColor}
                      onChange={(e) => methods.setValue("primaryColor", e.target.value)}
                    />
                    <span className={styles.colorField__label}>Primary</span>
                  </div>
                  <div className={styles.colorField}>
                    <input
                      type="color"
                      className={styles.colorField__swatch}
                      value={watchedValues.secondaryColor}
                      onChange={(e) => methods.setValue("secondaryColor", e.target.value)}
                    />
                    <span className={styles.colorField__label}>Secondary</span>
                  </div>
                  <div className={styles.colorField}>
                    <input
                      type="color"
                      className={styles.colorField__swatch}
                      value={watchedValues.accentColor}
                      onChange={(e) => methods.setValue("accentColor", e.target.value)}
                    />
                    <span className={styles.colorField__label}>Accent</span>
                  </div>
                </div>
              </div>

              {/* Hero Gradient */}
              <div className={styles.section}>
                <h3 className={styles.section__title}>Hero Gradient</h3>
                <p className={styles.section__description}>
                  CSS gradient overlay applied on top of the hero image.
                </p>
                <Textarea label="Gradient CSS" name="heroGradient" className="mb-4" />
              </div>

              {/* Stats Bar */}
              <div className={styles.section}>
                <h3 className={styles.section__title}>Stats Bar</h3>
                <p className={styles.section__description}>
                  Three key stats shown below the hero section. Use dynamic codes in the value field to auto-update from event data.
                </p>
                <div className={styles.statsGrid}>
                  {([1, 2, 3] as const).map((n) => (
                    <div key={n} className={styles.statField}>
                      <div className={styles.statField__row}>
                        <Textfield
                          label={`Stat ${n} Value`}
                          name={`stat${n}Value` as keyof LandingPageFormValues}
                          className="mb-2"
                        />
                        <Textfield
                          label={`Stat ${n} Label`}
                          name={`stat${n}Label` as keyof LandingPageFormValues}
                          className="mb-2"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.tokenReference}>
                  <span className={styles.tokenReference__title}>Dynamic codes:</span>
                  <div className={styles.tokenReference__list}>
                    {STAT_TOKENS.map((t) => (
                      <span key={t.token} className={styles.tokenReference__chip} title={t.description}>
                        {t.token}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabContent>

          {/* SEO Tab */}
          <TabContent id="SEO" value={tabValue} className="mt-8">
            <div className={styles.market}>
              <div className={styles.section}>
                <h3 className={styles.section__title}>Search Engine Optimization</h3>
                <p className={styles.section__description}>
                  Control how your event appears in search results and social media shares.
                </p>
                <Textfield label="SEO Title" name="seoTitle" className="mb-4" />
                <Textarea label="Meta Description" name="seoDescription" className="mb-4" />
                <Textfield label="OG Image URL" name="ogImage" className="mb-4" />
              </div>
            </div>
          </TabContent>

          {/* Sharing Tab */}
          <TabContent id="Sharing" value={tabValue} className="mt-8">
            <div className={styles.market}>
              <div className={styles.section}>
                <h3 className={styles.section__title}>Landing Page URL</h3>
                <p className={styles.section__description}>
                  Share this link with potential attendees.
                </p>
                <div className={styles.linkPreview}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  {typeof window !== "undefined"
                    ? `${window.location.origin}/${space.slug}/event/${space._id}`
                    : `/{tenant}/event/{eventId}`}
                </div>
              </div>

              <div className={styles.section}>
                <h3 className={styles.section__title}>Access Control</h3>
                <p className={styles.section__description}>
                  Control who can view specific sections of the landing page.
                </p>
                <div className={styles.tabGrid}>
                  {["Attendees List", "Donor List", "Schedule", "Shop"].map((tab) => (
                    <div key={tab} className={styles.tabToggle}>
                      <span className={styles.tabToggle__label}>{tab}</span>
                      <select style={{ fontSize: "0.8125rem", padding: "4px 8px", borderRadius: "6px", border: "1px solid var(--border)" }}>
                        <option value="public">Public</option>
                        <option value="code">Access Code</option>
                        <option value="registered">Registered Only</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabContent>
        </TabMenu>
      </FormProvider>
    </SettingPageWrapper>
  );
};

export default SpaceMarket;
