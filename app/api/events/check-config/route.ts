import { NextResponse } from "next/server";

/**
 * GET /api/events/check-config?eventId=xxx&spaceId=yyy
 *
 * Diagnostic endpoint: queries AppSync for event data and checks
 * whether configJson is stored in the database.
 *
 * Tries multiple query strategies since not all resolvers have API_KEY auth:
 * 1. getASpaceEvent (by ObjectId) — may require Cognito auth
 * 2. getAllSpaceEventsForASpace (by spaceId) — list query, may allow API_KEY
 */
export async function GET(req: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(req.url, "http://localhost");
    const eventId = searchParams.get("eventId");
    const spaceId = searchParams.get("spaceId");

    if (!eventId && !spaceId) {
      return NextResponse.json({ error: "Provide eventId or spaceId query param" }, { status: 400 });
    }

    const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
    const apiKey = process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

    if (!endpoint || !apiKey) {
      return NextResponse.json({ error: "AppSync config missing" }, { status: 500 });
    }

    const results: Record<string, unknown> = {};

    // Strategy 1: getASpaceEvent by ObjectId
    if (eventId && /^[a-f0-9]{24}$/i.test(eventId)) {
      const query = `query GetASpaceEvent($spaceEventId: ID!) {
        getASpaceEvent(spaceEventId: $spaceEventId) {
          _id
          name
          description
          configJson
          spaceId
        }
      }`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey },
        body: JSON.stringify({ query, variables: { spaceEventId: eventId } }),
      });
      const data = await res.json();
      if (data.errors) {
        results.getASpaceEvent = { error: data.errors[0]?.message, errorType: data.errors[0]?.errorType };
      } else if (data.data?.getASpaceEvent) {
        results.getASpaceEvent = formatEvent(data.data.getASpaceEvent);
      } else {
        results.getASpaceEvent = { found: false };
      }
    }

    // Strategy 2: getAllSpaceEventsForASpace (list query — may have different auth)
    const targetSpaceId = spaceId || (eventId && /^[a-f0-9]{24}$/i.test(eventId) ? null : null);
    if (targetSpaceId) {
      const query = `query GetAllSpaceEventsForASpace($spaceId: ID!) {
        getAllSpaceEventsForASpace(spaceId: $spaceId) {
          _id
          name
          configJson
        }
      }`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey },
        body: JSON.stringify({ query, variables: { spaceId: targetSpaceId } }),
      });
      const data = await res.json();
      if (data.errors) {
        results.getAllSpaceEvents = { error: data.errors[0]?.message, errorType: data.errors[0]?.errorType };
      } else if (data.data?.getAllSpaceEventsForASpace) {
        results.getAllSpaceEvents = data.data.getAllSpaceEventsForASpace.map(formatEvent);
      } else {
        results.getAllSpaceEvents = { found: false };
      }
    }

    // Strategy 3: Try a test mutation (dry-run style) to check if editASpaceEvent is accessible
    if (eventId) {
      results.mutationAuthTest = "Use POST /api/events/save-config to test writes";
    }

    return NextResponse.json({
      eventId,
      spaceId,
      strategies: results,
      note: "If getASpaceEvent returns Unauthorized, ask backend to enable API_KEY auth on event queries for public landing pages",
    });
  } catch (err) {
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Unknown error",
    }, { status: 500 });
  }
}

function formatEvent(event: Record<string, unknown>): Record<string, unknown> {
  let configKeys: string[] = [];
  let configUpdatedAt: string | null = null;

  if (event.configJson && typeof event.configJson === "string") {
    try {
      const parsed = JSON.parse(event.configJson);
      configKeys = Object.keys(parsed);
      configUpdatedAt = parsed.updatedAt ?? null;
    } catch {
      // invalid JSON
    }
  }

  return {
    found: true,
    _id: event._id,
    name: event.name,
    hasConfigJson: !!event.configJson,
    configJsonLength: typeof event.configJson === "string" ? event.configJson.length : 0,
    configKeys,
    configUpdatedAt,
  };
}
