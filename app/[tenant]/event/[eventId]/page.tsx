import React from "react";
import { notFound } from "next/navigation";
import { HttpLink } from "@apollo/client";
import { ApolloClient, InMemoryCache } from "@apollo/experimental-nextjs-app-support";
import cache from "@graphql/cache";
import { GET_SPACE_EVENT } from "@graphql/event.graphql";
import { mapSpaceEventToEventData } from "utils/events/mapSpaceEvent";
import { getEventData } from "data/events/meeks-reunion";
import EventLandingPage from "@atomic/pages/event-landing";

/** Public Apollo client using API_KEY auth — no login required */
function getPublicClient(): InstanceType<typeof ApolloClient> {
  return new ApolloClient({
    cache: new InMemoryCache(cache),
    link: new HttpLink({
      uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
      headers: {
        "x-api-key": "da2-oopbtrwbp5dqfpvhm7lzdqjfei",
      },
    }),
  });
}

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

  // Try GraphQL with public API_KEY client (no auth required)
  try {
    const client = getPublicClient();
    const { data } = await client.query({
      query: GET_SPACE_EVENT,
      variables: { spaceEventId: params.eventId },
    });
    if (data?.getASpaceEvent) {
      event = mapSpaceEventToEventData(data.getASpaceEvent);
    }
  } catch (err) {
    // GraphQL unavailable or event not found — fall through to mock data
    console.error("Event page GraphQL error:", err, "eventId:", params.eventId);
  }

  // Fall back to mock data — but preserve the real backend eventId
  // so client-side queries (registrations, donations) use the correct ID
  if (!event) {
    const seedEvent = getEventData(params.eventId);
    if (seedEvent) {
      event = { ...seedEvent, id: params.eventId };
    }
  }

  if (!event) {
    notFound();
  }

  return <EventLandingPage event={event} />;
};

export default EventPage;
