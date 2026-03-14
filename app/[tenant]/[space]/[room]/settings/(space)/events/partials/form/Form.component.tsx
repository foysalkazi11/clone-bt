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
import { saveEventConfig } from "utils/eventConfig";

import Details from "./details/Details.component";
import VenueSchedule from "./venue/VenueSchedule.component";
import TicketsAndDonations from "./tickets/TicketsAndDonations.component";
import LandingPage from "./landing/LandingPage.component";
import Registration from "./registration/Registration.component";

const TAB_IDS = ["details", "venue", "tickets", "landing", "registration"] as const;
const TAB_LABELS = ["Details", "Venue & Schedule", "Tickets", "Landing Page", "Registration"] as const;

interface EventFormProps {
  hideForm: () => void;
}

const EventForm = ({ hideForm }: EventFormProps) => {
  const [tabValue, setTabValue] = useState<string>("details");
  const { space } = useSpace();
  const { handleCreateEvent, loading } = useEditSpaceEvent();

  const methods = useForm<TEvent>({
    resolver: zodResolver(eventSchema),
    defaultValues: eventDefault,
  });

  const watchedValues = methods.watch();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-save to localStorage (debounced 500ms) for landing page bridge
  useEffect(() => {
    const eventId = space.slug || space._id;
    if (!eventId) return;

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
          locations: watchedValues.locations,
          accommodation: watchedValues.accommodation.enabled
            ? {
                name: watchedValues.accommodation.name,
                rate: watchedValues.accommodation.rate,
                code: watchedValues.accommodation.code || undefined,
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
    try {
      await handleCreateEvent(space._id, {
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
      });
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
      <Actionbar title="Create Event">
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
