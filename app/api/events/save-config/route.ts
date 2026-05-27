import { NextResponse } from "next/server";

interface SaveConfigBody {
  spaceEventId: string;
  configJson: string;
}

/**
 * POST /api/events/save-config
 *
 * Persists event configJson via AppSync editASpaceEvent mutation.
 * Uses API key auth (no Cognito needed).
 *
 * With backend resolver fix (2026-03-19), the mutation should now
 * return the updated event cleanly. If it still errors, we return
 * the descriptive error from the resolver for debugging.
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

    const mutation = `
      mutation EditASpaceEvent($input: EditSpaceEvent!) {
        editASpaceEvent(input: $input) {
          _id
          name
          configJson
        }
      }
    `;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        query: mutation,
        variables: {
          input: {
            editId: spaceEventId,
            editableObject: { configJson },
          },
        },
      }),
    });

    const data = await res.json();

    // Mutation succeeded — backend resolver returned the updated event
    if (data.data?.editASpaceEvent?._id) {
      return NextResponse.json({
        success: true,
        eventId: data.data.editASpaceEvent._id,
        hasConfigJson: !!data.data.editASpaceEvent.configJson,
      });
    }

    // Mutation had errors — return them for debugging
    // Backend fix should now give descriptive errors instead of null
    if (data.errors) {
      console.error("editASpaceEvent errors:", JSON.stringify(data.errors, null, 2));
      return NextResponse.json({
        error: data.errors[0]?.message || "Failed to save event config",
        errorType: data.errors[0]?.errorType,
        details: data.errors,
      }, { status: 500 });
    }

    // Unexpected response shape
    return NextResponse.json({
      error: "Unexpected response from AppSync",
      response: data,
    }, { status: 500 });
  } catch (err) {
    console.error("Save event config error:", err);
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Failed to save event config",
    }, { status: 500 });
  }
}
