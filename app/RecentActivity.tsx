import { getRecentActivity } from "@/lib/data";
import { Avatar } from "@/components/Avatar";
import { formatRelativeTime } from "@/lib/utils";

async function fetchActivity() {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return getRecentActivity(5);
}

export async function RecentActivity() {
  const activities = await fetchActivity();

  return (
    <div className="rally-card p-6 h-full">
      <h2 className="text-base font-semibold text-text-primary mb-5">Recent Activity</h2>

      {activities.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-3xl mb-3">🕑</div>
          <p className="text-text-secondary text-sm">No recent activity</p>
        </div>
      ) : (
        <ul className="space-y-4" role="list" aria-label="Recent RSVP activity">
          {activities.map((activity, i) => (
            <li
              key={activity.id}
              className="flex items-start gap-3 group"
              aria-label={`${activity.name} RSVP'd to ${activity.event.name}`}
            >
              <Avatar name={activity.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary leading-snug">
                  <span className="font-medium">{activity.name}</span>
                  <span className="text-text-secondary"> RSVP'd to </span>
                  <span className="text-accent font-medium truncate">{activity.event.name}</span>
                </p>
                <p className="text-xs text-text-muted mt-0.5">
                  {formatRelativeTime(activity.rsvpDate)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
