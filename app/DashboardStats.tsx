import { getDashboardStats } from "@/lib/data";

// Artificial delay so skeleton is visible on screen recording
async function fetchStats() {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return getDashboardStats();
}

const statCards = [
  {
    key: "totalEvents" as const,
    label: "Total Events",
    icon: "🗓️",
    description: "All events in Rally",
    color: "text-accent",
  },
  {
    key: "totalAttendees" as const,
    label: "Total Attendees",
    icon: "👥",
    description: "Across all events",
    color: "text-blue-400",
  },
  {
    key: "upcomingThisWeek" as const,
    label: "Upcoming This Week",
    icon: "⚡",
    description: "Events in next 7 days",
    color: "text-amber-400",
  },
  {
    key: "avgRSVPRate" as const,
    label: "Avg. RSVP Rate",
    icon: "📊",
    description: "Confirmed ÷ total invited",
    color: "text-emerald-400",
    suffix: "%",
  },
];

export async function DashboardStats() {
  const stats = await fetchStats();

  return (
    <>
      {statCards.map((card) => {
        const value = stats[card.key];
        return (
          <div
            key={card.key}
            className="rally-card p-6 space-y-4 hover:border-border hover:bg-card-hover transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-text-secondary">{card.label}</span>
              <span className="text-xl" aria-hidden="true">{card.icon}</span>
            </div>

            <div>
              <span className={`text-4xl font-bold tracking-tight ${card.color}`}>
                {value}
                {card.suffix ?? ""}
              </span>
            </div>

            <p className="text-xs text-text-muted">{card.description}</p>
          </div>
        );
      })}
    </>
  );
}
