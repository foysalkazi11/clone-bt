import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

/** Always fetch fresh event data — no SSR caching */
export const dynamic = "force-dynamic";
import { HttpLink } from "@apollo/client";
import { ApolloClient, InMemoryCache } from "@apollo/experimental-nextjs-app-support";
import cache from "@graphql/cache";
import {
  GET_SPACE_EVENT_GLOBAL,
  GET_SPACE_EVENT_BY_SLUG_GLOBAL,
  GET_SPACE_EVENT_GLOBAL_COMPAT,
  GET_SPACE_EVENT_BY_SLUG_GLOBAL_COMPAT,
} from "@graphql/event.graphql";
import { mapSpaceEventToEventData } from "utils/events/mapSpaceEvent";
import type { EventData } from "data/events/types";
import EventLandingPage from "@atomic/pages/event-landing";
import { getSession } from "library/amplify";

/** Public Apollo client using API_KEY auth — no login required */
function getPublicClient(): InstanceType<typeof ApolloClient> {
  const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;
  if (!apiKey) {
    throw new Error("APPSYNC_API_KEY env var is required for public event pages");
  }
  return new ApolloClient({
    cache: new InMemoryCache(cache),
    link: new HttpLink({
      uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
      headers: {
        "x-api-key": apiKey,
      },
    }),
  });
}

/** Check if the eventId looks like a MongoDB ObjectId (24-char hex) */
function isObjectId(id: string): boolean {
  return /^[a-f0-9]{24}$/i.test(id);
}

const FACILITATOR_ROLES = new Set(["OWNER", "ADMIN", "ORGANIZER", "FACILITATOR"]);

/**
 * Determine if the current user is a facilitator by reading the JWT directly.
 * The event URL tenant segment ("meeks-reunion") may differ from the user's
 * profile key in custom:userInfo ("themeeksfamily"), so we check ALL tenant
 * profiles rather than just the URL tenant slug.
 */
async function resolveIsFacilitator(): Promise<boolean> {
  try {
    const session = await getSession();
    if (!session?.tokens?.idToken) return false;
    const profileStr = session.tokens.idToken.payload["custom:userInfo"] as string;
    const userProfiles: Record<string, { uId?: string; rl?: string }> = JSON.parse(profileStr);
    return Object.values(userProfiles).some(
      (p) => p?.uId && FACILITATOR_ROLES.has((p.rl ?? "").toUpperCase()),
    );
  } catch {
    return false;
  }
}


interface EventPageProps {
  params: {
    tenant: string;
    eventId: string;
  };
}

/** Returns true when AppSync rejects a field that doesn't exist in its schema yet. */
function isSchemaValidationError(errors: readonly { message: string; path?: readonly unknown[] | null }[]): boolean {
  return errors.some((e) => e.path == null && e.message.includes("FieldUndefined"));
}

/** Fetch event data from GraphQL — shared by page and generateMetadata.
 *  Tries the full fragment first; falls back to a compat fragment (no shopDataJson)
 *  when the dev AppSync schema hasn't been updated yet. */
async function fetchEvent(eventId: string): Promise<EventData | null> {
  try {
    const client = getPublicClient();

    if (isObjectId(eventId)) {
      let { data, errors } = await client.query({
        query: GET_SPACE_EVENT_GLOBAL,
        variables: { spaceEventId: eventId },
        errorPolicy: "all",
      });
      if (errors?.length && isSchemaValidationError(errors)) {
        console.warn("[EventPage] Dev schema missing new fields — retrying with compat fragment");
        ({ data, errors } = await client.query({
          query: GET_SPACE_EVENT_GLOBAL_COMPAT,
          variables: { spaceEventId: eventId },
          errorPolicy: "all",
        }));
      }
      if (data?.getASpaceEventGlobal) {
        return mapSpaceEventToEventData(data.getASpaceEventGlobal);
      }
    } else {
      let { data, errors } = await client.query({
        query: GET_SPACE_EVENT_BY_SLUG_GLOBAL,
        variables: { spaceSlug: eventId },
        errorPolicy: "all",
      });
      if (errors?.length && isSchemaValidationError(errors)) {
        console.warn("[EventPage] Dev schema missing new fields — retrying with compat fragment");
        ({ data, errors } = await client.query({
          query: GET_SPACE_EVENT_BY_SLUG_GLOBAL_COMPAT,
          variables: { spaceSlug: eventId },
          errorPolicy: "all",
        }));
      }
      if (data?.getSpaceEventBySlugGlobal) {
        return mapSpaceEventToEventData(data.getSpaceEventBySlugGlobal);
      }
    }
  } catch (err) {
    const e = err as Error & { graphQLErrors?: unknown[]; networkError?: unknown };
    console.error("[EventPage] GraphQL fetch failed:", e.message, {
      graphQLErrors: e.graphQLErrors,
      networkError: e.networkError,
    });
  }

  return null;
}

/** SEO metadata for social sharing and search engines */
export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const event = await fetchEvent(params.eventId);
  if (!event) return { title: "Event Not Found" };

  const title = `${event.name} | BigTopa`;
  const description = event.tagline || `Join ${event.name} on BigTopa`;

  // Separate image concerns: ogImage (social preview), heroImage (banner fallback), logo (favicon)
  const ogImage = event.ogImage || event.heroImage || null;

  // Favicon: event logo → tenant logo from S3 → BigTopa default
  const imageDomain = process.env.NEXT_PUBLIC_IMAGE_DOMAIN || "";
  const logoUrl = event.logo
    || (imageDomain ? `${imageDomain}/${params.tenant}/logo` : null);
  const faviconUrl = logoUrl || "/icons/favicon.ico";

  // Canonical URL for og:url
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `https://${process.env.NEXT_PUBLIC_DOMAIN || "bigtopa.com"}`;
  const pageUrl = `${baseUrl}/${params.tenant}/event/${params.eventId}`;

  return {
    title,
    description,
    icons: { icon: faviconUrl },
    openGraph: {
      title: event.name,
      description,
      type: "website",
      url: pageUrl,
      siteName: "BigTopa Events",
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: event.name }] } : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: event.name,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    ...(logoUrl ? { other: { "og:logo": logoUrl } } : {}),
  };
}

/**
 * Event Landing Page — Server Component
 *
 * Resolves events by ID (24-char hex) or by slug (human-readable string).
 * Client-side localStorage overrides are applied by the useEventConfig hook
 * inside EventLandingPage (for settings page → landing page bridge).
 */
const EventPage = async ({ params }: EventPageProps): Promise<React.ReactElement> => {
  const [event, isFacilitator] = await Promise.all([
    fetchEvent(params.eventId),
    resolveIsFacilitator(),
  ]);

  if (!event) {
    notFound();
  }

  // tenantId for Stripe Connect payment routing:
  // 1. Prefer configJson.tenantId (set by settings page, always the real tenant ID)
  // 2. Fall back to URL param (may be space slug, not tenant ID — legacy behavior)
  if (!event.tenantId) {
    event.tenantId = params.tenant;
  }

  return <EventLandingPage event={event} isFacilitator={isFacilitator} />;
};

export default EventPage;
