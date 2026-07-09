import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { getEventById, getAttendeesByEventId } from "@/lib/data";
import { Avatar } from "@/components/Avatar";
import { StatusBadge } from "@/components/StatusBadge";
import { ExportAttendeesButton } from "@/components/ExportAttendeesButton";
import { formatEventDate, formatEventTime } from "@/lib/utils";
import type { Metadata } from "next";

interface EventDetailPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const event = getEventById(params.id);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.name,
    description: `Event details, attendees, and RSVP status for ${event.name}.`,
  };
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  const event = getEventById(params.id);
  if (!event) notFound();

  const attendees = getAttendeesByEventId(params.id);
  const confirmed = attendees.filter((a) => a.rsvpStatus === "confirmed").length;
  const pending = attendees.filter((a) => a.rsvpStatus === "pending").length;
  const declined = attendees.filter((a) => a.rsvpStatus === "declined").length;
  const total = attendees.length;

  const rsvpRate = total > 0 ? Math.round((confirmed / total) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Back link */}
      <Link
        href="/events"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors duration-150"
        aria-label="Back to Events"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Events
      </Link>

      {/* Event header */}
      <div className="rally-card p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <StatusBadge status={event.status} />
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">{event.name}</h1>
            <p className="text-text-secondary text-sm max-w-xl">{event.description}</p>
          </div>
          <ExportAttendeesButton eventId={params.id} />
        </div>

        <div className="flex flex-wrap gap-6 pt-2">
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <Calendar className="w-4 h-4 text-text-muted" />
            <span>{formatEventDate(event.date)}</span>
            <span className="text-text-muted">·</span>
            <span>{formatEventTime(event.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <MapPin className="w-4 h-4 text-text-muted" />
            <span>{event.location}</span>
          </div>
        </div>
      </div>

      {/* RSVP stat strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rally-card p-5 text-center">
          <p className="text-3xl font-bold text-confirmed">{confirmed}</p>
          <p className="text-text-secondary text-xs mt-1">Confirmed</p>
        </div>
        <div className="rally-card p-5 text-center">
          <p className="text-3xl font-bold text-pending">{pending}</p>
          <p className="text-text-secondary text-xs mt-1">Pending</p>
        </div>
        <div className="rally-card p-5 text-center">
          <p className="text-3xl font-bold text-declined">{declined}</p>
          <p className="text-text-secondary text-xs mt-1">Declined</p>
        </div>
        <div className="rally-card p-5 text-center">
          <p className="text-3xl font-bold text-accent">{rsvpRate}%</p>
          <p className="text-text-secondary text-xs mt-1">RSVP Rate</p>
        </div>
      </div>

      {/* Attendee table */}
      <div className="rally-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border-subtle">
          <h2 className="text-base font-semibold text-text-primary">
            Attendees
            <span className="ml-2 text-sm font-normal text-text-muted">({total})</span>
          </h2>
        </div>

        {total === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-4xl mb-4">🎫</div>
            <h3 className="text-text-primary font-semibold mb-1">No attendees yet</h3>
            <p className="text-text-secondary text-sm">
              Attendees will appear here once they RSVP to this event.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" aria-label={`Attendees for ${event.name}`}>
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Attendee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider hidden sm:table-cell">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    RSVP
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider hidden md:table-cell">
                    Ticket
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {attendees.map((attendee) => (
                  <tr
                    key={attendee.id}
                    className="hover:bg-white/[0.02] transition-colors duration-100"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={attendee.name} size="sm" />
                        <span className="text-sm font-medium text-text-primary">
                          {attendee.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-sm text-text-secondary">{attendee.email}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={attendee.rsvpStatus} />
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-sm text-text-secondary">{attendee.ticketType}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
