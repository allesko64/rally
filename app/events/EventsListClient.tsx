"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronDown, Calendar, Users, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { formatEventDate } from "@/lib/utils";
import type { Event } from "@/lib/data";

interface EventsListClientProps {
  events: (Event & { attendeeCount: number })[];
}

type SortKey = "date" | "attendees";

export function EventsListClient({ events }: EventsListClientProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("date");

  const filtered = useMemo(() => {
    let result = events.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase())
    );

    if (sortBy === "date") {
      result = result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else {
      result = result.sort((a, b) => b.attendeeCount - a.attendeeCount);
    }

    return result;
  }, [events, search, sortBy]);

  return (
    <div className="space-y-5">
      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            id="events-search"
            type="text"
            placeholder="Search events or locations…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rally-input w-full pl-10"
            aria-label="Search events"
          />
        </div>

        <div className="relative">
          <select
            id="events-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="rally-select pr-10"
            aria-label="Sort events"
          >
            <option value="date">Sort by Date</option>
            <option value="attendees">Sort by Attendees</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-text-muted">
        {filtered.length === events.length
          ? `${events.length} events`
          : `${filtered.length} of ${events.length} events`}
      </p>

      {/* Events grid */}
      {filtered.length === 0 ? (
        <div className="rally-card flex flex-col items-center justify-center py-20 text-center">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-text-primary font-semibold mb-1">No events found</h3>
          <p className="text-text-secondary text-sm">Try a different search term</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((event) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              id={`event-card-${event.id}`}
              className="rally-card-hover p-6 flex flex-col gap-4 group cursor-pointer"
              aria-label={`View details for ${event.name}`}
            >
              {/* Top row: status badge */}
              <div className="flex items-start justify-between gap-2">
                <StatusBadge status={event.status} />
                <span className="text-text-muted text-xs font-mono">
                  #{event.id.split("-")[1]}
                </span>
              </div>

              {/* Event name */}
              <h2 className="text-base font-semibold text-text-primary leading-snug group-hover:text-accent transition-colors duration-150">
                {event.name}
              </h2>

              {/* Meta */}
              <div className="space-y-2 mt-auto">
                <div className="flex items-center gap-2 text-text-secondary text-xs">
                  <Calendar className="w-3.5 h-3.5 flex-shrink-0 text-text-muted" />
                  <span>{formatEventDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary text-xs">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-text-muted" />
                  <span className="truncate">{event.location}</span>
                </div>
              </div>

              {/* Attendee count */}
              <div className="rally-divider pt-4 flex items-center gap-2 text-text-secondary text-sm">
                <Users className="w-4 h-4 text-text-muted" />
                <span>
                  <span className="font-semibold text-text-primary">{event.attendeeCount}</span>{" "}
                  attendee{event.attendeeCount !== 1 ? "s" : ""}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
