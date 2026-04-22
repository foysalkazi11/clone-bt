import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

import { TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faSave } from "@fortawesome/pro-light-svg-icons";
import { faTimes, faDownload, faUpload } from "@fortawesome/pro-regular-svg-icons";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TEvent, eventSchema, eventDefault } from "./Form.schema";
import { useEditSpaceEvent } from "hooks/api/useEvent";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { deleteEventConfig, saveEventConfig, loadEventConfig, eventDataToConfig } from "utils/eventConfig";
import { toastError, toastSuccess } from "library/toast";
import type { EventLandingConfig } from "utils/eventConfig";
import { getEventData } from "data/events/meeks-reunion";
import { exportEventConfig, readEventImportFile } from "utils/eventExport";
import type { SimpleSpaceEvent } from "@type/graphql";

import Details from "./details/Details.component";
import VenueSchedule from "./venue/VenueSchedule.component";
import TicketsAndDonations from "./tickets/TicketsAndDonations.component";
import LandingPage from "./landing/LandingPage.component";
import Registration from "./registration/Registration.component";

const TAB_IDS = ["details", "venue", "tickets", "landing", "registration"] as const;
const TAB_LABELS = ["Details", "Venue & Schedule", "Tickets", "Landing Page", "Registration"] as const;

/**
 * Convert saved EventLandingConfig back to TEvent form values.
 * Merges saved values onto eventDefault so any new fields get defaults.
 */
function configToFormValues(config: EventLandingConfig): Partial<TEvent> {
  const values: Partial<TEvent> = {};
  const m = config.market;
  if (m) {
    if (m.eventName) values.name = m.eventName;
    if (m.tagline) values.tagline = m.tagline;
    if (m.badge) values.badge = m.badge;
    if (m.shortLocation) values.shortLocation = m.shortLocation;
    if (m.heroImage) values.heroImage = m.heroImage;
    if (m.logo) values.logo = m.logo;
    if (m.theme) {
      if (m.theme.primary) values.primaryColor = m.theme.primary;
      if (m.theme.secondary) values.secondaryColor = m.theme.secondary;
      if (m.theme.accent) values.accentColor = m.theme.accent;
      if (m.theme.heroGradient) values.heroGradient = m.theme.heroGradient;
    }
    if (m.stats && m.stats.length > 0) {
      values.stats = m.stats.map((s) => ({ label: String(s.label), value: String(s.value) }));
    }
    if (m.seo) {
      if (m.seo.title) values.seoTitle = m.seo.title;
      if (m.seo.description) values.seoDescription = m.seo.description;
      if (m.seo.ogImage) values.ogImage = m.seo.ogImage;
    }
    if (m.tabAccess) {
      if (m.tabAccess.attendees) values.tabAccessAttendees = m.tabAccess.attendees as TEvent["tabAccessAttendees"];
      if (m.tabAccess.donors) values.tabAccessDonors = m.tabAccess.donors as TEvent["tabAccessDonors"];
      if (m.tabAccess.schedule) values.tabAccessSchedule = m.tabAccess.schedule as TEvent["tabAccessSchedule"];
      if (m.tabAccess.shop) values.tabAccessShop = m.tabAccess.shop as TEvent["tabAccessShop"];
    }
    if (m.whatsIncluded) values.whatsIncluded = m.whatsIncluded;
    if (m.contactEmail) values.contactEmail = m.contactEmail;
    if (m.contactPhone) values.contactPhone = m.contactPhone;
    if (m.shopSubtitle !== undefined) values.shopSubtitle = m.shopSubtitle;
    if (m.shopCampaignIds && m.shopCampaignIds.length > 0) values.shopCampaignIds = m.shopCampaignIds;
  }
  const mon = config.monetize;
  if (mon) {
    if (mon.ticketTiers && mon.ticketTiers.length > 0) {
      values.ticketTiers = mon.ticketTiers.map((t) => ({
        id: t.id,
        name: t.name,
        description: t.description || "",
        price: t.price,
        ageRange: "",
        color: t.color,
        features: t.features,
        popular: t.popular ?? false,
        rooms: [],
        meetups: [],
      }));
    }
    if (mon.donationTiers && mon.donationTiers.length > 0) {
      values.donationTiers = mon.donationTiers.map((t) => ({
        id: t.id,
        name: t.name,
        emoji: t.emoji || "⭐",
        minAmount: t.minAmount,
        description: t.description || "",
        color: t.color,
      }));
    }
    if (mon.donationsEnabled !== undefined) values.donationsEnabled = mon.donationsEnabled;
    if (mon.showDonorAmounts !== undefined) values.showDonorAmounts = mon.showDonorAmounts;
    if (mon.donorMessages !== undefined) values.donorMessages = mon.donorMessages;
  }
  const d = config.details;
  if (d) {
    if (d.eventType) values.eventType = d.eventType;
    if (d.description) values.description = d.description;
    if (d.startDate) {
      const [y, m, day] = d.startDate.split("T")[0].split("-").map(Number);
      values.startDate = new Date(y, m - 1, day);
    }
    if (d.endDate) {
      const [y, m, day] = d.endDate.split("T")[0].split("-").map(Number);
      values.endDate = new Date(y, m - 1, day);
    }
    if (d.enterEventDate) {
      const [y, m, day] = d.enterEventDate.split("T")[0].split("-").map(Number);
      values.enterEventDate = new Date(y, m - 1, day);
    }
    if (d.locations && d.locations.length > 0) {
      values.locations = d.locations.map((l) => ({
        name: l.name,
        address: l.address,
        directionsUrl: l.directionsUrl || "",
      }));
    }
    if (d.accommodation) {
      values.accommodation = {
        enabled: true,
        description: d.accommodation.description || "",
        contact: d.accommodation.contact || "",
      };
    }
    if (d.schedule && d.schedule.length > 0) {
      values.schedule = d.schedule.map((day) => ({
        day: day.day,
        date: day.date,
        title: day.title,
        emoji: day.emoji || "",
        color: day.color,
        activities: day.activities.map((a) => ({
          timeRange: a.timeRange,
          durationLabel: a.durationLabel || "",
          title: a.title,
          description: a.description || "",
          locationName: a.locationName || "",
          features: a.features || [],
          whatToBring: a.whatToBring || [],
          subSchedule: a.subSchedule?.map((s) => ({ time: s.time, title: s.title })) || [],
        })),
      }));
    }
    if (d.importantInfo && d.importantInfo.length > 0) values.importantInfo = d.importantInfo;
    if (d.accessCode) values.accessCode = d.accessCode;
    if (d.registrationDeadlines) {
      if (d.registrationDeadlines.earlyBird) values.registrationDeadlineEarlyBird = d.registrationDeadlines.earlyBird;
      if (d.registrationDeadlines.final) values.registrationDeadlineFinal = d.registrationDeadlines.final;
    }
    if (d.formFields && d.formFields.length > 0) values.formFields = d.formFields;
  }
  if (config.gallery) {
    const g = config.gallery;
    values.galleryEnabled = true;
    values.galleryId = g.galleryId;
    values.galleryDisplayTitle = g.displayTitle ?? "";
    values.gallerySubtitle = g.subtitle ?? "";
    values.galleryPosition = g.position;
    values.galleryRelativeTo = g.relativeTo as "hero" | "content";
    values.galleryLayout = g.layout;
    values.galleryAutoplay = g.autoplay;
    values.gallerySpeed = g.speed;
    values.galleryBatchSize = g.batchSize ?? 6;
    values.galleryTransition = g.transition;
    values.galleryMobileLayout = g.mobileLayout ?? 'photo-wall';
  }
  return values;
}

/**
 * Convert TEvent form values → EventLandingConfig.
 * Extracted from the auto-save effect so it can also be used for export.
 * @param tenantId — owning tenant ID, written once for Stripe Connect payment routing
 */
export function formValuesToConfig(values: TEvent, tenantId?: string): EventLandingConfig {
  return {
    ...(tenantId ? { tenantId } : {}),
    market: {
      eventName: values.name || undefined,
      tagline: values.tagline || undefined,
      badge: values.badge || undefined,
      shortLocation: values.shortLocation || undefined,
      heroImage: values.heroImage || undefined,
      logo: values.logo || undefined,
      theme: {
        primary: values.primaryColor,
        secondary: values.secondaryColor,
        accent: values.accentColor,
        heroGradient: values.heroGradient,
      },
      stats: values.stats
        .map((s) => ({ label: s.label, value: s.value }))
        .filter((s) => s.label && s.value),
      seo: {
        title: values.seoTitle || undefined,
        description: values.seoDescription || undefined,
        ogImage: values.ogImage || undefined,
      },
      tabAccess: {
        attendees: values.tabAccessAttendees,
        donors: values.tabAccessDonors,
        schedule: values.tabAccessSchedule,
        shop: values.tabAccessShop,
      },
      whatsIncluded: values.whatsIncluded.filter(Boolean),
      contactEmail: values.contactEmail || undefined,
      contactPhone: values.contactPhone || undefined,
      shopSubtitle: values.shopSubtitle || undefined,
      shopCampaignIds: values.shopCampaignIds.length > 0 ? values.shopCampaignIds : undefined,
    },
    monetize: {
      ticketTiers: values.ticketTiers.map((t) => ({
        id: t.id,
        name: t.name,
        description: t.description,
        price: Number(t.price) || 0,
        ageRange: t.ageRange || undefined,
        color: t.color,
        features: t.features,
        popular: t.popular,
      })),
      donationTiers: values.donationTiers.map((t) => ({
        id: t.id,
        name: t.name,
        emoji: t.emoji,
        minAmount: Number(t.minAmount) || 0,
        description: t.description || "",
        color: t.color,
      })),
      donationsEnabled: values.donationsEnabled,
      showDonorAmounts: values.showDonorAmounts,
      donorMessages: values.donorMessages,
    },
    details: {
      eventType: values.eventType,
      description: values.description || undefined,
      startDate: values.startDate instanceof Date
        ? values.startDate.toISOString()
        : values.startDate || undefined,
      endDate: values.endDate instanceof Date
        ? values.endDate.toISOString()
        : values.endDate || undefined,
      enterEventDate: values.enterEventDate instanceof Date
        ? values.enterEventDate.toISOString()
        : values.enterEventDate || undefined,
      locations: values.locations,
      accommodation: (values.accommodation.description || values.accommodation.contact)
        ? {
            description: values.accommodation.description || undefined,
            contact: values.accommodation.contact || undefined,
          }
        : undefined,
      schedule: values.schedule.map((day) => ({
        day: day.day,
        date: day.date,
        title: day.title,
        emoji: day.emoji || undefined,
        color: day.color,
        activities: day.activities.map((a) => ({
          timeRange: a.timeRange,
          durationLabel: a.durationLabel || undefined,
          title: a.title,
          description: a.description || undefined,
          locationName: a.locationName || undefined,
          features: a.features,
          whatToBring: a.whatToBring,
          subSchedule: a.subSchedule?.map((s) => ({ time: s.time, title: s.title })),
        })),
      })),
      importantInfo: values.importantInfo,
      accessCode: values.accessCode || undefined,
      registrationDeadlines: {
        earlyBird: values.registrationDeadlineEarlyBird || undefined,
        final: values.registrationDeadlineFinal || undefined,
      },
      formFields: values.formFields,
    },
    ...(values.galleryEnabled && values.galleryId
      ? {
          gallery: {
            galleryId: values.galleryId,
            displayTitle: values.galleryDisplayTitle || undefined,
            subtitle: values.gallerySubtitle || undefined,
            position: values.galleryPosition,
            relativeTo: values.galleryRelativeTo,
            layout: values.galleryLayout,
            autoplay: values.galleryAutoplay,
            speed: Number(values.gallerySpeed),
            batchSize: Number(values.galleryBatchSize),
            transition: values.galleryTransition,
            mobileLayout: values.galleryMobileLayout,
          },
        }
      : {}),
    updatedAt: new Date().toISOString(),
  };
}

function eventToFormValues(ev: SimpleSpaceEvent): Partial<TEvent> {
  // Parse configJson first — it carries the full event config (theme, schedule, etc.)
  let configValues: Partial<TEvent> = {};
  const configJsonStr = (ev as any).configJson as string | undefined;
  if (configJsonStr) {
    try {
      const config = JSON.parse(configJsonStr) as EventLandingConfig;
      configValues = configToFormValues(config);
    } catch {
      // Invalid JSON — fall through to basic fields
    }
  }

  // Basic GraphQL fields override configJson where both exist
  const basicValues: Partial<TEvent> = {
    name: ev.name || "",
    description: ev.description || "",
    ...((ev as any).shopCampaignIds?.length > 0 ? { shopCampaignIds: (ev as any).shopCampaignIds } : {}),
    ...(ev.duration ? { endDate: new Date(new Date(ev.createdAtStringType || Date.now()).getTime() + ev.duration * 86400000) } : {}),
    ...(ev.createdAtStringType ? { startDate: new Date(ev.createdAtStringType) } : {}),
    ticketTiers: ev.tickets?.map((t: any) => ({
      id: t._id || t.name?.toLowerCase().replace(/\s+/g, "-") || "",
      name: t.name || "",
      description: "",
      price: t.price || 0,
      ageRange: "",
      color: "purple",
      features: [],
      popular: false,
      rooms: t.rooms || [],
      meetups: t.meetups || [],
    })) || [],
  };

  // If configJson had rich ticket tiers, prefer those over bare-bones GQL tickets
  if (configValues.ticketTiers && configValues.ticketTiers.length > 0) {
    delete basicValues.ticketTiers;
  }

  return { ...configValues, ...basicValues };
}

interface EventFormProps {
  hideForm: () => void;
  event?: SimpleSpaceEvent | null;
  mode?: "create" | "edit" | "duplicate" | "import";
  duplicateSource?: SimpleSpaceEvent | null;
  duplicateFromLocal?: boolean;
  importConfig?: EventLandingConfig;
}

const EventForm = ({ hideForm, event, mode = "edit", duplicateSource, duplicateFromLocal, importConfig }: EventFormProps) => {
  const [tabValue, setTabValue] = useState<string>("details");
  const { space } = useSpace();
  const { id: tenantId } = useTenant();
  const { handleCreateEvent, handleEditEvent, loading } = useEditSpaceEvent();
  // Track the backend event ID — once created, subsequent saves edit instead of creating duplicates
  const savedEventIdRef = useRef<string | null>(event?._id ?? null);
  const isEditing = (mode === "edit" && !!event) || !!savedEventIdRef.current;

  const legacyEventId = space.slug || space._id;

  // Draft key strategy:
  // - Backend edit: store under real event id (`event._id`)
  // - Create/duplicate/import: store under generated `draft-*` key
  // - Local placeholders (editLocal / duplicateFromLocal): keep using legacy key for backward compatibility
  const draftIdRef = useRef<string>("");
  if (!draftIdRef.current) {
    draftIdRef.current = `draft-${legacyEventId}-${Date.now()}`;
  }

  const isLocalPlaceholder =
    (mode === "edit" && !event) || (mode === "duplicate" && !!duplicateFromLocal && !duplicateSource);

  const draftEventId = isEditing && event?._id ? event._id : isLocalPlaceholder ? legacyEventId : draftIdRef.current;

  // Build initial values based on mode
  const initialValues = useMemo((): TEvent => {
    if (mode === "create") {
      // Brand new event — blank defaults only
      return { ...eventDefault };
    }

    if (mode === "import" && importConfig) {
      return { ...eventDefault, ...configToFormValues(importConfig) };
    }

    // For "edit" (local or backend) and "duplicate" — load seed + localStorage
    let savedConfig: EventLandingConfig | null = null;
    let seedConfig: EventLandingConfig | null = null;

    if (typeof window !== "undefined") {
      const seedEventId = legacyEventId;
      savedConfig = draftEventId ? loadEventConfig(draftEventId) : null;

      // Load mock data as base layer so empty fields get filled
      if (!event) {
        const seedData = getEventData(seedEventId) || getEventData("meeks-reunion-2026");
        if (seedData) {
          seedConfig = eventDataToConfig(seedData);
          // If no localStorage yet, persist the seed so landing page can find it
          if (!savedConfig) {
            if (draftEventId) saveEventConfig(draftEventId, seedConfig);
          }
        }
      }
    }

    const base: TEvent = {
      ...eventDefault,
      ...(seedConfig ? configToFormValues(seedConfig) : {}),
      ...(event ? eventToFormValues(event) : {}),
      ...(savedConfig ? configToFormValues(savedConfig) : {}),
    };

    if (mode === "duplicate") {
      // For duplicate: use the source data but clear identity fields
      const sourceValues = duplicateSource
        ? { ...eventDefault, ...eventToFormValues(duplicateSource) }
        : duplicateFromLocal
          ? base
          : { ...eventDefault };

      return {
        ...sourceValues,
        name: sourceValues.name ? `${sourceValues.name} (Copy)` : "",
      };
    }

    return base;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const title = mode === "create"
    ? "Create Event"
    : mode === "duplicate"
      ? "Duplicate Event"
      : mode === "import"
        ? "Import Event"
        : "Edit Event";

  const methods = useForm<TEvent>({
    resolver: zodResolver(eventSchema),
    defaultValues: initialValues,
  });

  const watchedValues = methods.watch();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Skip the first save — it fires before user has interacted
  const initializedRef = useRef(false);

  // Auto-save to localStorage (debounced 500ms) for landing page bridge
  useEffect(() => {
    if (!draftEventId) return;

    // Skip the initial render — form just loaded saved values, no need to re-save
    if (!initializedRef.current) {
      initializedRef.current = true;
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      saveEventConfig(draftEventId, formValuesToConfig(watchedValues, tenantId));
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [watchedValues, draftEventId]);

  // Export current form state as .bigtopa.json
  const handleExport = useCallback(() => {
    const config = formValuesToConfig(watchedValues, tenantId);
    exportEventConfig(config);
  }, [watchedValues, tenantId]);

  // GraphQL save for backend-supported fields + full config as configJson
  const onSaveEvent: SubmitHandler<TEvent> = async (data) => {
    const config = formValuesToConfig(data, tenantId);
    const eventPayload = {
      name: data.name,
      description: data.description,
      duration: Math.max(
        1,
        Math.ceil(
          (new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
        ),
      ),
      createdAtStringType: data.startDate.toISOString(),
      tickets: data.ticketTiers.map((t) => ({
        name: t.name,
        price: Number(t.price) || 0,
        quantity: 0,
        rooms: t.rooms,
      })),
      // Full event config — single JSON field carries everything the backend
      // doesn't have individual fields for (theme, schedule, locations, etc.)
      configJson: JSON.stringify(config),
      shopCampaignIds: data.shopCampaignIds,
    };

    try {
      const legacyKey = legacyEventId;
      let savedEvent:
        | {
            _id?: string | null;
          }
        | null = null;

      const editId = savedEventIdRef.current || event?._id;
      if (isEditing && editId) {
        savedEvent = (await handleEditEvent(editId, eventPayload)) ?? null;
      } else {
        savedEvent = (await handleCreateEvent(space._id, eventPayload)) ?? null;
      }

      const savedEventId = savedEvent?._id ?? null;
      if (savedEventId) {
        // Track the ID so subsequent saves edit this event instead of creating a new one
        savedEventIdRef.current = savedEventId;
        // Backend is now authoritative — clear local draft so public page reads from server
        deleteEventConfig(savedEventId);
      }

      // Prevent stale overrides (legacy key can collide across multiple events per space)
      if (legacyKey) {
        deleteEventConfig(legacyKey);
      }

      // Remove draft key if it doesn't match the saved backend event id
      if (draftEventId && draftEventId !== savedEventId) {
        deleteEventConfig(draftEventId);
      }

      toastSuccess("Event saved successfully");
      hideForm();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save event";
      toastError(message);
    }
  };

  // Map tab label clicks → tab IDs
  const handleTabChange = (label: string) => {
    const index = TAB_LABELS.indexOf(label as (typeof TAB_LABELS)[number]);
    if (index >= 0) setTabValue(TAB_IDS[index]);
  };

  const activeLabel =
    TAB_LABELS[TAB_IDS.indexOf(tabValue as (typeof TAB_IDS)[number])] || "Details";

  const { isDirty } = methods.formState;
  const hasDraft = isDirty && !!draftEventId;

  return (
    <FormProvider {...methods}>
      <Actionbar title={title}>
        <IconButton
          variant="outline"
          icon={faDownload}
          className="mr-2"
          onClick={handleExport}
          title="Export event"
        />
        <IconButton
          variant="outline"
          icon={faSave}
          className="mr-2"
          onClick={methods.handleSubmit(onSaveEvent)}
          disabled={loading}
        />
        <IconButton variant="outline" icon={faTimes} onClick={hideForm} />
      </Actionbar>
      {hasDraft && (
        <div style={{
          background: "#fef3c7",
          borderBottom: "1px solid #f59e0b",
          padding: "0.5rem 1.25rem",
          fontSize: "0.8125rem",
          color: "#92400e",
        }}>
          Unsaved draft — only visible to you. Save to publish changes to the event page.
        </div>
      )}
      <TabMenu
        fluid
        className="mt-5 ml-5 mr-5"
        variant="outlined"
        size="large"
        menus={TAB_LABELS}
        value={activeLabel}
        setTabValue={handleTabChange}
      >
        <Details active={tabValue} />
        <VenueSchedule active={tabValue} />
        <TicketsAndDonations active={tabValue} tenantId={tenantId} />
        <LandingPage active={tabValue} />
        <Registration active={tabValue} eventId={savedEventIdRef.current || event?._id} />
      </TabMenu>
    </FormProvider>
  );
};

export default EventForm;
