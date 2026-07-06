import fs from "fs";
import path from "path";

export type EventStatus = "upcoming" | "past";
export type RSVPStatus = "confirmed" | "pending" | "declined";

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  status: EventStatus;
  description: string;
}

export interface Attendee {
  id: string;
  eventId: string;
  name: string;
  email: string;
  rsvpStatus: RSVPStatus;
  ticketType: string;
  rsvpDate: string;
}

export interface AttendeeWithEvent extends Attendee {
  event: Event;
}

function readJSON<T>(filename: string): T {
  const filePath = path.join(process.cwd(), "data", filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

export function getEvents(): Event[] {
  return readJSON<Event[]>("events.json");
}

export function getAttendees(): Attendee[] {
  return readJSON<Attendee[]>("attendees.json");
}

export function getEventById(id: string): Event | undefined {
  return getEvents().find((e) => e.id === id);
}

export function getAttendeesByEventId(eventId: string): Attendee[] {
  return getAttendees().filter((a) => a.eventId === eventId);
}

export function getUpcomingEventCount(): number {
  const now = new Date();
  return getEvents().filter((e) => new Date(e.date) > now).length;
}

export function getEventWithAttendeeCount(): (Event & { attendeeCount: number })[] {
  const events = getEvents();
  const attendees = getAttendees();
  return events.map((e) => ({
    ...e,
    attendeeCount: attendees.filter((a) => a.eventId === e.id).length,
  }));
}

export function getDashboardStats() {
  const events = getEvents();
  const attendees = getAttendees();

  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const totalEvents = events.length;
  const totalAttendees = attendees.length;

  const upcomingThisWeek = events.filter((e) => {
    const d = new Date(e.date);
    return d >= now && d <= weekFromNow;
  }).length;

  const confirmedCount = attendees.filter((a) => a.rsvpStatus === "confirmed").length;
  const avgRSVPRate =
    totalAttendees > 0 ? Math.round((confirmedCount / totalAttendees) * 100) : 0;

  return { totalEvents, totalAttendees, upcomingThisWeek, avgRSVPRate };
}

export function getRecentActivity(limit = 5): AttendeeWithEvent[] {
  const events = getEvents();
  const attendees = getAttendees();
  const eventMap = new Map(events.map((e) => [e.id, e]));

  return attendees
    .map((a) => ({ ...a, event: eventMap.get(a.eventId)! }))
    .filter((a) => a.event)
    .sort((a, b) => new Date(b.rsvpDate).getTime() - new Date(a.rsvpDate).getTime())
    .slice(0, limit);
}

export function getSignupsByWeek(weeksBack = 8): { week: string; signups: number }[] {
  const attendees = getAttendees();
  const now = new Date();

  return Array.from({ length: weeksBack }, (_, i) => {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - (weeksBack - 1 - i) * 7 - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    const signups = attendees.filter((a) => {
      const d = new Date(a.rsvpDate);
      return d >= weekStart && d <= weekEnd;
    }).length;

    const label = weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return { week: label, signups };
  });
}
