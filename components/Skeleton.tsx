import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn("skeleton rounded-xl bg-white/5", className)}
      aria-hidden="true"
    />
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rally-card p-6 space-y-3">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-10 w-20" />
      <Skeleton className="h-3 w-36" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="rally-card p-6 space-y-4">
      <Skeleton className="h-5 w-44" />
      <Skeleton className="h-56 w-full" />
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div className="rally-card p-6 space-y-4">
      <Skeleton className="h-5 w-36" />
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="w-9 h-9 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-3.5 w-48" />
            <Skeleton className="h-3 w-32" />
          </div>
          <Skeleton className="h-3 w-16" />
        </div>
      ))}
    </div>
  );
}
