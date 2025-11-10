import { Suspense } from "react";
import { getOverviewStats } from "../../server/overview/get-overview-stats";
import { getRecentActivity } from "../../server/overview/get-recent-activity";
import StatsCards from "./stats-cards";
import RecentActivity from "./recent-activity";
import { Skeleton } from "@/components/ui/skeleton";

const Overview = async () => {
  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <Suspense fallback={<StatsCardsSkeleton />}>
        <StatsCardsWrapper />
      </Suspense>

      {/* Recent Activity */}
      <Suspense fallback={<RecentActivitySkeleton />}>
        <RecentActivityWrapper />
      </Suspense>
    </div>
  );
};

const StatsCardsWrapper = async () => {
  const result = await getOverviewStats();
  if (!result.data?.success) {
    return <div className="text-center py-8 text-muted-foreground">
      Failed to load statistics
    </div>;
  }
  return <StatsCards stats={result.data.payload} />;
};

const RecentActivityWrapper = async () => {
  const result = await getRecentActivity();
  if (!result.data?.success) {
    return <div className="text-center py-8 text-muted-foreground">
      Failed to load recent activity
    </div>;
  }
  return <RecentActivity activities={result.data.payload} />;
};

const StatsCardsSkeleton = () => (
  <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="bg-card p-6 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
          </div>
          <Skeleton className="h-10 w-10 rounded-lg" />
        </div>
      </div>
    ))}
  </div>
);

const RecentActivitySkeleton = () => (
  <div className="bg-card rounded-xl p-6 border border-border">
    <div className="space-y-4">
      <Skeleton className="h-6 w-40" />
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="space-y-1 flex-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Overview;