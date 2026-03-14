import React from "react";
import { notFound } from "next/navigation";
import { getClient } from "library/apollo/server";
import { GET_SPACE_EVENT } from "@graphql/event.graphql";
import { mapSpaceEventToEventData } from "utils/events/mapSpaceEvent";
import { getEventData } from "data/events/meeks-reunion";
import EventLandingPage from "@atomic/pages/event-landing";

interface EventPageProps {
  params: {
    tenant: string;
    eventId: string;
  };
}

/**
 * Event Landing Page — Server Component
 *
 * Data source priority:
 *   1. GraphQL (SpaceEvent from backend) → mapped via mapSpaceEventToEventData
 *   2. Mock data fallback (data/events/meeks-reunion.ts) — removed when backend is fully wired
 *
 * Client-side localStorage overrides are applied by the useEventConfig hook
 * inside EventLandingPage (for settings page → landing page bridge).
 */
const EventPage = async ({ params }: EventPageProps): Promise<React.ReactElement> => {
  let event = null;

  // Try GraphQL first
  try {
    const client = await getClient();
    const { data } = await client.query({
      query: GET_SPACE_EVENT,
      variables: { spaceEventId: params.eventId },
    });
    if (data?.getASpaceEvent) {
      event = mapSpaceEventToEventData(data.getASpaceEvent);
    }
  } catch {
    // GraphQL unavailable or event not found — fall through to mock data
  }

  // Fall back to mock data
  if (!event) {
    event = getEventData(params.eventId);
  }

  if (!event) {
    notFound();
  }

  return <EventLandingPage event={event} />;
};

export default EventPage;
