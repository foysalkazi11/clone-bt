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
    const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

    // Debug: show env vars and make a test request
    if (searchParams.get("debug")) {
      const debugInfo: Record<string, unknown> = {
        endpoint: endpoint?.trim(),
        apiKeyPrefix: apiKey?.substring(0, 10) + "...",
        apiKeyLength: apiKey?.length,
        source: process.env.APPSYNC_API_KEY ? "APPSYNC_API_KEY" : process.env.NEXT_PUBLIC_APPSYNC_API_KEY ? "NEXT_PUBLIC_APPSYNC_API_KEY" : "none",
      };

      // Make a minimal test query to see the raw response
      if (endpoint && apiKey) {
        try {
          const testId = eventId || "69bdcfd9ce2fe2919fa24957";
          const testQuery = `query { getASpaceEventGlobal(spaceEventId: "${testId}") { _id name configJson } }`;
          const headers: Record<string, string> = {
            "Content-Type": "application/json",
            "x-api-key": apiKey.trim(),
          };
          debugInfo.requestHeaders = headers;
          const res = await fetch(endpoint.trim(), {
            method: "POST",
            headers,
            body: JSON.stringify({ query: testQuery }),
          });
          debugInfo.responseStatus = res.status;
          debugInfo.responseHeaders = Object.fromEntries(res.headers.entries());
          debugInfo.responseBody = await res.json();
        } catch (err) {
          debugInfo.fetchError = err instanceof Error ? err.message : String(err);
        }
      }

      return NextResponse.json(debugInfo);
    }

    if (!endpoint || !apiKey) {
      return NextResponse.json({ error: "AppSync config missing" }, { status: 500 });
    }

    const results: Record<string, unknown> = {};

    // Strategy 1: getASpaceEventGlobal (public API_KEY) by ObjectId
    if (eventId && /^[a-f0-9]{24}$/i.test(eventId)) {
      const query = `query GetASpaceEventGlobal($spaceEventId: ID!) {
        getASpaceEventGlobal(spaceEventId: $spaceEventId) {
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
        results.getASpaceEventGlobal = { error: data.errors[0]?.message, errorType: data.errors[0]?.errorType };
      } else if (data.data?.getASpaceEventGlobal) {
        results.getASpaceEventGlobal = formatEvent(data.data.getASpaceEventGlobal);
      } else {
        results.getASpaceEventGlobal = { found: false };
      }
    }

    // Strategy 2: getSpaceEventBySlugGlobal (public API_KEY) by slug
    if (eventId && !/^[a-f0-9]{24}$/i.test(eventId)) {
      const query = `query GetSpaceEventBySlugGlobal($spaceSlug: String!) {
        getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {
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
        body: JSON.stringify({ query, variables: { spaceSlug: eventId } }),
      });
      const data = await res.json();
      if (data.errors) {
        results.getSpaceEventBySlugGlobal = { error: data.errors[0]?.message, errorType: data.errors[0]?.errorType };
      } else if (data.data?.getSpaceEventBySlugGlobal) {
        results.getSpaceEventBySlugGlobal = formatEvent(data.data.getSpaceEventBySlugGlobal);
      } else {
        results.getSpaceEventBySlugGlobal = { found: false };
      }
    }

    return NextResponse.json({
      eventId,
      spaceId,
      strategies: results,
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
