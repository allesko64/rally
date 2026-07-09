import { NextResponse } from "next/server";
import { exportAttendeesToCSV } from "@/lib/csvExport";

/**
 * GET /api/export-attendees
 *
 * Generates a CSV file containing all attendee records and returns it as a
 * downloadable file attachment.
 *
 * Response headers:
 * - `Content-Type: text/csv`
 * - `Content-Disposition: attachment; filename="attendees_export_<timestamp>.csv"`
 *
 * Returns HTTP 200 with an empty (header-only) CSV when no attendees exist.
 * Returns HTTP 500 when data retrieval fails.
 */
export async function GET() {
  try {
    const csv = exportAttendeesToCSV();

    // Build a timestamp string safe for use in filenames (no colons on Windows).
    const now = new Date();
    const timestamp = now
      .toISOString()
      .replace(/[:.]/g, "-")
      .replace("T", "T")
      .slice(0, 19); // e.g. "2026-07-09T11-13-14"

    const filename = `attendees_export_${timestamp}.csv`;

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
