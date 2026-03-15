import React, { useState, useEffect, useRef } from "react";

import { TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faSave } from "@fortawesome/pro-light-svg-icons";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TEvent, eventSchema, eventDefault } from "./Form.schema";
import { useEditSpaceEvent } from "hooks/api/useEvent";
import { useSpace } from "context/Space.context";
import { saveEventConfig, loadEventConfig, eventDataToConfig } from "utils/eventConfig";
import type { EventLandingConfig } from "utils/eventConfig";
import { getEventData } from "data/events/meeks-reunion";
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
        })),
      }));
    }
    if (d.importantInfo && d.importantInfo.length > 0) values.importantInfo = d.importantInfo;
    if (d.accessCode) values.accessCode = d.accessCode;
    if (d.registrationDeadlines) {
      if (d.registrationDeadlines.earlyBird) values.registrationDeadlineEarlyBird = d.registrationDeadlines.earlyBird;
      if (d.registrationDeadlines.final) values.registrationDeadlineFinal = d.registrationDeadlines.final;
    }
    if (d.formFields) values.formFields = d.formFields;
  }
  return values;
}

interface EventFormProps {
  hideForm: () => void;
  event?: SimpleSpaceEvent | null;
}

const EventForm = ({ hideForm, event }: EventFormProps) => {
  const [tabValue, setTabValue] = useState<string>("details");
  const { space } = useSpace();
  const { handleCreateEvent, handleEditEvent, loading } = useEditSpaceEvent();
  const isEditing = !!event;

  // Build initial values: localStorage → seed from mock → defaults
  let savedConfig: EventLandingConfig | null = null;
  if (typeof window !== "undefined") {
    const eventId = space.slug || space._id;
    savedConfig = loadEventConfig(eventId);

    // Seed-on-first-load: if no localStorage config and no GraphQL event,
    // populate from mock/template data so form is never empty
    if (!savedConfig && !event) {
      const seedData = getEventData(eventId) || getEventData("meeks-reunion-2026");
      if (seedData) {
        const seedConfig = eventDataToConfig(seedData);
        saveEventConfig(eventId, seedConfig);
        savedConfig = seedConfig;
      }
    }
  }

  const eventToFormValues = (ev: SimpleSpaceEvent): Partial<TEvent> => ({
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
  });

  const initialValues: TEvent = {
    ...eventDefault,
    ...(event ? eventToFormValues(event) : {}),
    ...(savedConfig ? configToFormValues(savedConfig) : {}),
  };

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
      saveEventConfig(eventId, {
        market: {
          eventName: watchedValues.name || undefined,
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
          stats: watchedValues.stats
            .map((s) => ({ label: s.label, value: s.value }))
            .filter((s) => s.label && s.value),
          seo: {
            title: watchedValues.seoTitle || undefined,
            description: watchedValues.seoDescription || undefined,
            ogImage: watchedValues.ogImage || undefined,
          },
          tabAccess: {
            attendees: watchedValues.tabAccessAttendees,
            donors: watchedValues.tabAccessDonors,
            schedule: watchedValues.tabAccessSchedule,
            shop: watchedValues.tabAccessShop,
          },
        },
        monetize: {
          ticketTiers: watchedValues.ticketTiers.map((t) => ({
            id: t.id,
            name: t.name,
            description: t.description,
            price: Number(t.price) || 0,
            ageRange: t.ageRange || undefined,
            color: t.color,
            features: t.features,
            popular: t.popular,
          })),
          donationsEnabled: watchedValues.donationsEnabled,
          showDonorAmounts: watchedValues.showDonorAmounts,
          donorMessages: watchedValues.donorMessages,
        },
        details: {
          eventType: watchedValues.eventType,
          description: watchedValues.description || undefined,
          startDate: watchedValues.startDate instanceof Date
            ? watchedValues.startDate.toISOString()
            : watchedValues.startDate || undefined,
          endDate: watchedValues.endDate instanceof Date
            ? watchedValues.endDate.toISOString()
            : watchedValues.endDate || undefined,
          locations: watchedValues.locations,
          accommodation: (watchedValues.accommodation.description || watchedValues.accommodation.contact)
            ? {
                description: watchedValues.accommodation.description || undefined,
                contact: watchedValues.accommodation.contact || undefined,
              }
            : undefined,
          schedule: watchedValues.schedule.map((day) => ({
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
            })),
          })),
          importantInfo: watchedValues.importantInfo,
          accessCode: watchedValues.accessCode || undefined,
          registrationDeadlines: {
            earlyBird: watchedValues.registrationDeadlineEarlyBird || undefined,
            final: watchedValues.registrationDeadlineFinal || undefined,
          },
          formFields: watchedValues.formFields,
        },
      });
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [watchedValues, space.slug, space._id]);

  // GraphQL save for backend-supported fields
  const onSaveEvent: SubmitHandler<TEvent> = async (data) => {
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
    };

    try {
      if (isEditing && event?._id) {
        await handleEditEvent(event._id, eventPayload);
      } else {
        await handleCreateEvent(space._id, eventPayload);
      }
      hideForm();
    } catch (err) {
      console.error("Failed to save event:", err);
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
      <Actionbar title={isEditing ? "Edit Event" : "Create Event"}>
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
