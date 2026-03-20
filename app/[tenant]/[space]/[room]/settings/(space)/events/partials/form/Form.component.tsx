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
import { saveEventConfig, loadEventConfig, eventDataToConfig } from "utils/eventConfig";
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
  return values;
}

/**
 * Convert TEvent form values → EventLandingConfig.
 * Extracted from the auto-save effect so it can also be used for export.
 */
export function formValuesToConfig(values: TEvent): EventLandingConfig {
  return {
    market: {
      eventName: values.name || undefined,
      tagline: values.tagline || undefined,
      badge: values.badge || undefined,
      shortLocation: values.shortLocation || undefined,
      heroImage: values.heroImage || undefined,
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
    updatedAt: new Date().toISOString(),
  };
}

function eventToFormValues(ev: SimpleSpaceEvent): Partial<TEvent> {
  return {
    name: ev.name || "",
    description: ev.description || "",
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
  const { handleCreateEvent, handleEditEvent, loading } = useEditSpaceEvent();
  const isEditing = mode === "edit" && !!event;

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
      const eventId = space.slug || space._id;
      savedConfig = loadEventConfig(eventId);

      // Load mock data as base layer so empty fields get filled
      if (!event) {
        const seedData = getEventData(eventId) || getEventData("meeks-reunion-2026");
        if (seedData) {
          seedConfig = eventDataToConfig(seedData);
          // If no localStorage yet, persist the seed so landing page can find it
          if (!savedConfig) {
            saveEventConfig(eventId, seedConfig);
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
    const eventId = space.slug || space._id;
    if (!eventId) return;

    // Skip the initial render — form just loaded saved values, no need to re-save
    if (!initializedRef.current) {
      initializedRef.current = true;
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      saveEventConfig(eventId, formValuesToConfig(watchedValues));
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [watchedValues, space.slug, space._id]);

  // Export current form state as .bigtopa.json
  const handleExport = useCallback(() => {
    const config = formValuesToConfig(watchedValues);
    exportEventConfig(config);
  }, [watchedValues]);

  // Save configJson via REST as fallback when GQL resolver fails
  const saveConfigViaRest = async (eventId: string, configJson: string): Promise<boolean> => {
    try {
      const res = await fetch("/api/events/save-config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spaceEventId: eventId, configJson }),
      });
      if (!res.ok) {
        const errData = await res.json();
        console.error("REST save-config error:", errData);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  };

  // GraphQL save for backend-supported fields + full config as configJson
  const onSaveEvent: SubmitHandler<TEvent> = async (data) => {
    const config = formValuesToConfig(data);
    const configJson = JSON.stringify(config);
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
      configJson,
    };

    // Save to localStorage immediately (always works, same device only)
    const eventId = space.slug || space._id;
    saveEventConfig(eventId, config);

    try {
      let gqlSuccess = false;
      try {
        if (isEditing && event?._id) {
          const result = await handleEditEvent(event._id, eventPayload);
          gqlSuccess = !!result?._id;
        } else {
          const result = await handleCreateEvent(space._id, eventPayload);
          gqlSuccess = !!result?._id;
        }
      } catch (gqlErr) {
        console.warn("GQL save failed, trying REST fallback:", gqlErr);
      }

      // If GQL failed, try REST fallback with event._id or space-level ID
      if (!gqlSuccess) {
        const targetId = event?._id || eventId;
        const restSuccess = await saveConfigViaRest(targetId, configJson);
        if (restSuccess) {
          toastSuccess("Event config saved to database");
          hideForm();
          return;
        }
        // Both GQL and REST failed — localStorage save still worked
        toastSuccess("Saved locally (database sync pending — backend resolver issue)");
        hideForm();
        return;
      }

      toastSuccess("Event saved successfully");
      hideForm();
    } catch (err) {
      // localStorage save already succeeded above
      toastSuccess("Saved locally (database sync pending)");
      hideForm();
    }
  };

  // Map tab label clicks → tab IDs
  const handleTabChange = (label: string) => {
    const index = TAB_LABELS.indexOf(label as (typeof TAB_LABELS)[number]);
    if (index >= 0) setTabValue(TAB_IDS[index]);
  };

  const activeLabel =
    TAB_LABELS[TAB_IDS.indexOf(tabValue as (typeof TAB_IDS)[number])] || "Details";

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
        <TicketsAndDonations active={tabValue} />
        <LandingPage active={tabValue} />
        <Registration active={tabValue} />
      </TabMenu>
    </FormProvider>
  );
};

export default EventForm;
