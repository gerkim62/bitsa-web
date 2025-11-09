import { getActivityLogs } from "../../server/activity-logs/get-activity-logs";
import ActivityLogsTable from "./activity-log-table";

const ActivityLogsTab = async ({
  page,
  limit = 10,
  searchParams,
}: {
  page: number;
  limit?: number;
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  const dateFrom = typeof searchParams.dateFrom === "string" ? searchParams.dateFrom : undefined;
  const dateTo = typeof searchParams.dateTo === "string" ? searchParams.dateTo : undefined;
  const actorId = typeof searchParams.actorId === "string" ? searchParams.actorId : undefined;
  const summary = typeof searchParams.summary === "string" ? searchParams.summary : undefined;

  const activityLogsResponse = await getActivityLogs({
    page,
    limit,
    dateFrom,
    dateTo,
    actorId,
    summary,
  });

  const activityLogs = activityLogsResponse.data?.payload || [];
  const pagination = activityLogsResponse.data?.pagination;

  return (
    <div className="max-w-7xl mx-auto">
      <ActivityLogsTable
        activityLogs={activityLogs}
        pagination={pagination || { page: 1, limit: 10, total: 0, totalPages: 0, hasNext: false, hasPrev: false }}
        searchParams={searchParams}
      />
    </div>
  );
};

export default ActivityLogsTab;