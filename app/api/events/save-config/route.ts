import { NextResponse } from "next/server";

interface SaveConfigBody {
  spaceEventId: string;
  configJson: string;
}

/**
 * POST /api/events/save-config
 *
 * REST fallback for persisting event configJson when the GQL
 * editASpaceEvent resolver is broken. Calls AppSync directly
 * with API key auth to update only the configJson field.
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

    // Try editASpaceEvent with only configJson (minimal payload)
    const mutation = `
      mutation EditASpaceEvent($input: EditSpaceEvent!) {
        editASpaceEvent(input: $input) {
          _id
          name
          configJson
        }
      }
    `;

    const res = await fetch(`https://${endpoint}/graphql`, {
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
            editableObject: {
              configJson,
            },
          },
        },
      }),
    });

    const data = await res.json();

    if (data.errors) {
      console.error("AppSync editASpaceEvent errors:", data.errors);
      return NextResponse.json({
        error: data.errors[0]?.message || "Failed to save event config",
        details: data.errors,
      }, { status: 500 });
    }

    return NextResponse.json({ success: true, eventId: data.data?.editASpaceEvent?._id });
  } catch (err) {
    console.error("Save event config error:", err);
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Failed to save event config",
    }, { status: 500 });
  }
}
