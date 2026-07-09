import { NextResponse } from "next/server";
import { exportAttendeesToCSV } from "@/lib/csvExport";

/**
 * GET /api/export-attendees?eventId=<id>
 *
 * Generates a CSV file containing attendees for the specified event and
 * returns it as a downloadable file attachment.
 *
 * Query parameters:
 * - `eventId` (required) — ID of the event whose attendees to export.
 *
 * Response headers:
 * - `Content-Type: text/csv`
 * - `Content-Disposition: attachment; filename="attendees_export_<eventId>_<timestamp>.csv"`
 *
 * Returns HTTP 400 when `eventId` is missing.
 * Returns HTTP 200 with an empty (header-only) CSV when no attendees exist.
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
