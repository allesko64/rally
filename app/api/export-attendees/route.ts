import { NextResponse } from "next/server";
import { getEventById } from "@/lib/data";
import { exportAttendeesToCSV } from "@/lib/csvExport";

/**
 * GET /api/export-attendees?eventId=<id>
 *
 * Generates a CSV file containing attendees for the specified event and
 * returns it as a downloadable file attachment.
 *
 * Verification is applied at three levels:
 * 1. `eventId` query param must be present (400 if missing).
 * 2. The event must exist in the data store (404 if not found).
 * 3. `exportAttendeesToCSV` filters attendees by `eventId` at both the
 *    data-fetch level and a row-level defensive filter.
 *
 * Query parameters:
 * - `eventId` (required) — ID of the event whose attendees to export.
 *
 * Response headers:
 * - `Content-Type: text/csv`
 * - `Content-Disposition: attachment; filename="attendees_export_<eventId>_<timestamp>.csv"`
 *
 * Returns HTTP 400 when `eventId` is missing.
 * Returns HTTP 404 when the event does not exist.
 * Returns HTTP 200 with an empty (header-only) CSV when the event exists but has no attendees.
 * Returns HTTP 500 when data retrieval fails.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId");

  if (!eventId) {
    return NextResponse.json(
      { error: "Missing required query parameter: eventId" },
      { status: 400 }
    );
  }

  // Verify the event exists before attempting to export its attendees.
  // This prevents a valid-looking but empty CSV being returned for unknown IDs.
  const event = getEventById(eventId);
  if (!event) {
    return NextResponse.json(
      { error: `Event not found: ${eventId}` },
      { status: 404 }
    );
  }

  try {
    const csv = exportAttendeesToCSV(eventId);

    // Build a timestamp string safe for use in filenames (no colons on Windows).
    const now = new Date();
    const timestamp = now
      .toISOString()
      .replace(/[:.]/g, "-")
      .replace("T", "T")
      .slice(0, 19); // e.g. "2026-07-09T11-13-14"

    const filename = `attendees_export_${eventId}_${timestamp}.csv`;

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("[export-attendees] Failed to generate CSV:", error);
    return NextResponse.json(
      { error: "Failed to export attendees. Please try again later." },
      { status: 500 }
    );
  }
}
