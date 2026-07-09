import { getAttendeesByEventId } from "@/lib/data";

/** CSV column headers for the attendee export. */
const CSV_HEADERS = ["id", "name", "email", "rsvpStatus", "ticketType", "rsvpDate"] as const;

/**
 * Escapes a single CSV field value according to RFC 4180:
 * - Wraps in double-quotes if the value contains a comma, double-quote, or newline.
 * - Doubles any embedded double-quote characters.
 */
function escapeCSVField(value: string): string {
  const needsQuoting = /[",\n\r]/.test(value);
  if (!needsQuoting) return value;
  return `"${value.replace(/"/g, '""')}"`;
}

/**
 * Retrieves attendees for the given event and serialises them as a UTF-8 CSV
 * string.
 *
 * Attendees are first fetched via {@link getAttendeesByEventId} and then
 * defensively re-filtered by `eventId` so that the output is guaranteed to
 * contain only records belonging to the requested event, regardless of any
 * future changes to the data layer.
 *
 * Fields exported per attendee: `id`, `name`, `email`, `rsvpStatus`,
 * `ticketType`, `rsvpDate`.
 *
 * @param eventId - The ID of the event whose attendees should be exported.
 * @returns A CSV string. When no matching attendees exist the string contains
 *   only the header row so callers always receive a well-formed CSV document.
 * @throws Re-throws any error thrown by {@link getAttendeesByEventId} so that
 *   the caller (e.g. an API route handler) can respond with the appropriate
 *   HTTP status code.
 */
export function exportAttendeesToCSV(eventId: string): string {
  // Fetch attendees scoped to the event, then apply a defensive filter to
  // guarantee no cross-event data leaks into the CSV output.
  const attendees = getAttendeesByEventId(eventId).filter(
    (a) => a.eventId === eventId
  );

  const header = CSV_HEADERS.join(",");

  if (attendees.length === 0) {
    return header + "\r\n";
  }

  const rows = attendees.map((attendee) => {
    const fields: string[] = [
      attendee.id,
      attendee.name,
      attendee.email,
      attendee.rsvpStatus,
      attendee.ticketType,
      attendee.rsvpDate,
    ];
    return fields.map(escapeCSVField).join(",");
  });

  return [header, ...rows].join("\r\n") + "\r\n";
}
