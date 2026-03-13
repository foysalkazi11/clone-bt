import React from "react";
import { notFound } from "next/navigation";
import { getEventData } from "data/events/meeks-reunion";
import EventLandingPage from "@atomic/pages/event-landing";

interface EventPageProps {
  params: {
    tenant: string;
    eventId: string;
  };
}

const EventPage = ({ params }: EventPageProps): React.ReactElement => {
  const event = getEventData(params.eventId);

  if (!event) {
    notFound();
  }

  return <EventLandingPage event={event} />;
};

export default EventPage;
