import { Suspense } from "react";
import { StatCardSkeleton, ChartSkeleton, ActivitySkeleton } from "@/components/Skeleton";
import { DashboardStats } from "./DashboardStats";
import { SignupsChart } from "./SignupsChart";
import { RecentActivity } from "./RecentActivity";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of all Rally events, attendees, and RSVP activity.",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1>
        <p className="text-text-secondary text-sm mt-1">
          Overview of your events and attendee activity
        </p>
      </div>

      {/* Stat cards — 2x2 grid */}
      <div className="grid grid-cols-2 gap-4">
        <Suspense
          fallback={
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          }
        >
          <DashboardStats />
        </Suspense>
      </div>

      {/* Chart + Activity row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Signups chart — spans 3 columns */}
        <div className="lg:col-span-3">
          <Suspense fallback={<ChartSkeleton />}>
            <SignupsChart />
          </Suspense>
        </div>

        {/* Recent activity — spans 2 columns */}
        <div className="lg:col-span-2">
          <Suspense fallback={<ActivitySkeleton />}>
            <RecentActivity />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
