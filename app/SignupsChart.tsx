import { getSignupsByWeek } from "@/lib/data";
import { SignupsChartClient } from "./SignupsChartClient";

async function fetchChartData() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return getSignupsByWeek(8);
}

export async function SignupsChart() {
  const data = await fetchChartData();

  return (
    <div className="rally-card p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-text-primary">Signups Over Time</h2>
          <p className="text-text-muted text-xs mt-0.5">RSVPs per week, last 8 weeks</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span className="text-xs text-text-secondary">Signups</span>
        </div>
      </div>
      <SignupsChartClient data={data} />
    </div>
  );
}
