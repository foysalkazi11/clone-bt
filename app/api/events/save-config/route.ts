import { NextResponse } from "next/server";

interface SaveConfigBody {
  spaceEventId: string;
  configJson: string;
}

/** Helper to call AppSync with API key auth */
async function appsyncFetch(
  endpoint: string,
  apiKey: string,
  query: string,
  variables: Record<string, unknown>,
): Promise<{ data?: Record<string, unknown>; errors?: Array<{ message: string }> }> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({ query, variables }),
  });
  return res.json();
}

/**
 * POST /api/events/save-config
 *
 * Persists event configJson via AppSync editASpaceEvent mutation.
 *
 * Strategy: The mutation's response mapping may error ("Cannot return null
 * for non-nullable type") even when the DynamoDB write succeeds. So we:
 * 1. Fire the mutation (accept that it may error on the response)
 * 2. Query the event back to verify configJson was actually written
 * 3. Return success if the read-back matches, error only if it truly failed
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: SaveConfigBody = await req.json();
    const { spaceEventId, configJson } = body;

    if (!spaceEventId || !configJson) {
      return NextResponse.json({ error: "Missing spaceEventId or configJson" }, { status: 400 });
    }

    const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
    const apiKey = process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

    if (!endpoint || !apiKey) {
      return NextResponse.json({ error: "AppSync config missing" }, { status: 500 });
    }

    // Step 1: Fire the mutation — may error on response mapping but still write
    const mutation = `
      mutation EditASpaceEvent($input: EditSpaceEvent!) {
        editASpaceEvent(input: $input) {
          _id
          configJson
        }
      }
    `;

    const mutationResult = await appsyncFetch(endpoint, apiKey, mutation, {
      input: {
        editId: spaceEventId,
        editableObject: { configJson },
      },
    });

    // If mutation succeeded cleanly, great
    if (!mutationResult.errors && mutationResult.data?.editASpaceEvent) {
      return NextResponse.json({ success: true, method: "mutation" });
    }

    // Step 2: Mutation errored — check if the write actually went through
    // by reading the event back and checking configJson
    console.warn(
      "editASpaceEvent mutation errored (expected — response mapping issue):",
      mutationResult.errors?.[0]?.message,
    );

    // Try reading by ID first
    const isObjectId = /^[a-f0-9]{24}$/i.test(spaceEventId);

    const queryById = `
      query GetASpaceEvent($spaceEventId: ID!) {
        getASpaceEvent(spaceEventId: $spaceEventId) {
          _id
          configJson
        }
      }
    `;
    const queryBySlug = `
      query GetSpaceEventBySlug($spaceSlug: String!) {
        getSpaceEventBySlug(spaceSlug: $spaceSlug) {
          _id
          configJson
        }
      }
    `;

    const readResult = await appsyncFetch(
      endpoint,
      apiKey,
      isObjectId ? queryById : queryBySlug,
      isObjectId ? { spaceEventId } : { spaceSlug: spaceEventId },
    );

    const event = isObjectId
      ? (readResult.data?.getASpaceEvent as Record<string, unknown> | undefined)
      : (readResult.data?.getSpaceEventBySlug as Record<string, unknown> | undefined);

    if (event?.configJson) {
      // Parse both to compare (ignore whitespace differences)
      try {
        const stored = JSON.parse(event.configJson as string);
        const sent = JSON.parse(configJson);
        // Check if updatedAt matches (our fingerprint)
        if (stored.updatedAt === sent.updatedAt) {
          return NextResponse.json({
            success: true,
            method: "write-through",
            message: "Mutation errored on response but data was written successfully",
          });
        }
      } catch {
        // JSON parse failed — compare raw strings
        if (event.configJson === configJson) {
          return NextResponse.json({ success: true, method: "write-through" });
        }
      }
    }

    // Step 3: Write truly failed — return the original error
    return NextResponse.json({
      error: mutationResult.errors?.[0]?.message || "Failed to save event config",
      details: mutationResult.errors,
      readBack: event ? { hasConfigJson: !!event.configJson } : null,
    }, { status: 500 });
  } catch (err) {
    console.error("Save event config error:", err);
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Failed to save event config",
    }, { status: 500 });
  }
}
