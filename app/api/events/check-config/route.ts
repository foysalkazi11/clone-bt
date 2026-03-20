import { NextResponse } from "next/server";

/**
 * GET /api/events/check-config?eventId=xxx
 *
 * Diagnostic endpoint: queries AppSync for an event and returns
 * whether configJson exists and what it contains. Useful for verifying
 * that the editASpaceEvent mutation actually persists data despite
 * its response mapping error.
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url, "http://localhost");
    const eventId = searchParams.get("eventId");

    if (!eventId) {
      return NextResponse.json({ error: "Missing eventId query param" }, { status: 400 });
    }

    const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
    const apiKey = process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

    if (!endpoint || !apiKey) {
      return NextResponse.json({ error: "AppSync config missing" }, { status: 500 });
    }

    const isObjectId = /^[a-f0-9]{24}$/i.test(eventId);

    const query = isObjectId
      ? `query GetASpaceEvent($spaceEventId: ID!) {
          getASpaceEvent(spaceEventId: $spaceEventId) {
            _id
            name
            description
            configJson
            spaceId
          }
        }`
      : `query GetSpaceEventBySlug($spaceSlug: String!) {
          getSpaceEventBySlug(spaceSlug: $spaceSlug) {
            _id
            name
            description
            configJson
            spaceId
          }
        }`;

    const variables = isObjectId
      ? { spaceEventId: eventId }
      : { spaceSlug: eventId };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({ query, variables }),
    });

    const data = await res.json();

    if (data.errors) {
      return NextResponse.json({
        error: data.errors[0]?.message,
        details: data.errors,
        queryUsed: isObjectId ? "getASpaceEvent" : "getSpaceEventBySlug",
      }, { status: 500 });
    }

    const event = isObjectId
      ? data.data?.getASpaceEvent
      : data.data?.getSpaceEventBySlug;

    if (!event) {
      return NextResponse.json({
        found: false,
        eventId,
        queryUsed: isObjectId ? "getASpaceEvent" : "getSpaceEventBySlug",
      });
    }

    // Parse configJson to show structure
    let configParsed = null;
    let configKeys: string[] = [];
    if (event.configJson) {
      try {
        configParsed = JSON.parse(event.configJson);
        configKeys = Object.keys(configParsed);
      } catch {
        configParsed = "INVALID_JSON";
      }
    }

    return NextResponse.json({
      found: true,
      eventId: event._id,
      name: event.name,
      spaceId: event.spaceId,
      hasConfigJson: !!event.configJson,
      configJsonLength: event.configJson?.length ?? 0,
      configKeys,
      configUpdatedAt: configParsed?.updatedAt ?? null,
      rawConfigJson: event.configJson,
    });
  } catch (err) {
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Unknown error",
    }, { status: 500 });
  }
}
