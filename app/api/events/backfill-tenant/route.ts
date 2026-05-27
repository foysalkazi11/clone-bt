import { NextResponse } from "next/server";

interface BackfillBody {
  spaceEventId: string;
  tenantId: string;
}

/**
 * POST /api/events/backfill-tenant
 *
 * Backfill tenantId into an existing event's configJson for Stripe Connect routing.
 * Fetches current configJson, merges tenantId, and saves back via editASpaceEvent.
 *
 * This is a one-time migration endpoint for events created before tenantId
 * was written into configJson automatically.
 */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body: BackfillBody = await req.json();
    const { spaceEventId, tenantId } = body;

    if (!spaceEventId || !tenantId) {
      return NextResponse.json({ error: "Missing spaceEventId or tenantId" }, { status: 400 });
    }

    const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;
    const apiKey = process.env.APPSYNC_API_KEY || process.env.NEXT_PUBLIC_APPSYNC_API_KEY;

    if (!endpoint || !apiKey) {
      return NextResponse.json({ error: "AppSync config missing" }, { status: 500 });
    }

    const headers = { "Content-Type": "application/json", "x-api-key": apiKey };

    // Step 1: Fetch current event to get existing configJson
    const fetchRes = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query($spaceEventId: ID!) {
          getASpaceEventGlobal(spaceEventId: $spaceEventId) {
            _id name configJson
          }
        }`,
        variables: { spaceEventId },
      }),
    });

    const fetchData = await fetchRes.json();
    const event = fetchData?.data?.getASpaceEventGlobal;

    if (!event) {
      return NextResponse.json({
        error: "Event not found",
        details: fetchData?.errors,
      }, { status: 404 });
    }

    // Step 2: Parse existing configJson and merge tenantId
    let config: Record<string, unknown> = {};
    if (event.configJson) {
      try {
        config = JSON.parse(event.configJson);
      } catch {
        // Invalid JSON — start fresh
      }
    }

    // Don't overwrite if already set correctly
    if (config.tenantId === tenantId) {
      return NextResponse.json({
        success: true,
        message: "tenantId already set correctly",
        eventId: event._id,
        eventName: event.name,
        tenantId,
      });
    }

    config.tenantId = tenantId;
    config.updatedAt = new Date().toISOString();
    const updatedConfigJson = JSON.stringify(config);

    // Step 3: Save back via editASpaceEvent
    const saveRes = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `mutation EditASpaceEvent($input: EditSpaceEvent!) {
          editASpaceEvent(input: $input) { _id name configJson }
        }`,
        variables: {
          input: {
            editId: spaceEventId,
            editableObject: { configJson: updatedConfigJson },
          },
        },
      }),
    });

    const saveData = await saveRes.json();

    if (saveData.data?.editASpaceEvent?._id) {
      return NextResponse.json({
        success: true,
        eventId: saveData.data.editASpaceEvent._id,
        eventName: event.name,
        tenantId,
        configJsonPreview: updatedConfigJson.substring(0, 200),
      });
    }

    return NextResponse.json({
      error: "Failed to save configJson",
      details: saveData?.errors,
    }, { status: 500 });
  } catch (err) {
    console.error("Backfill tenant error:", err);
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Backfill failed",
    }, { status: 500 });
  }
}
