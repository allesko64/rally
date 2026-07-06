import type { RSVPStatus, EventStatus } from "@/lib/data";

interface StatusBadgeProps {
  status: RSVPStatus | EventStatus | string;
}

const statusConfig: Record<string, { label: string; className: string; dot?: boolean }> = {
  confirmed: { label: "Confirmed", className: "badge-confirmed" },
  pending: { label: "Pending", className: "badge-pending" },
  declined: { label: "Declined", className: "badge-declined" },
  upcoming: { label: "Upcoming", className: "badge-upcoming", dot: true },
  past: { label: "Past", className: "badge-past" },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] ?? { label: status, className: "badge-past" };

  return (
    <span className={config.className}>
      {config.dot && <span className="pulse-dot" aria-hidden="true" />}
      {config.label}
    </span>
  );
}
