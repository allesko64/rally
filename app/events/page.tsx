import { getEventWithAttendeeCount } from "@/lib/data";
import { EventsListClient } from "./EventsListClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Browse and filter all Rally events by name, date, and attendee count.",
};

export default function EventsPage() {
  const events = getEventWithAttendeeCount();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Events</h1>
        <p className="text-text-secondary text-sm mt-1">
          {events.length} events total · search and filter below
        </p>
      </div>

      <EventsListClient events={events} />
    </div>
  );
}
