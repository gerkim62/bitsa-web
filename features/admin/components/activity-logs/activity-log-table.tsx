
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/formaters";
import SearchInput from "@/shared/search/component";
import Pagination from "@/shared/pagination/component";
import ActivityLogDetailsModal from "./activity-log-details-modal";
import { Activity, FileText, User } from "lucide-react";

interface ActivityLog {
    id: number;
    verbose: string;
    summary: string;
    createdAt: Date;
    updatedAt: Date;
    actor: {
        id: string;
        name: string;
        email: string;
    };
}

interface ActivityLogsTableProps {
    activityLogs: ActivityLog[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
    searchParams: Record<string, string | string[] | undefined>;
}

const ActivityLogsTable = ({ activityLogs, pagination, searchParams }: ActivityLogsTableProps) => {

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                            <FileText className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <h1 className="text-2xl md:text-4xl font-bold text-foreground">Activity Logs</h1>
                    </div>
                    <p className="text-muted-foreground ml-15">
                        View and monitor system activity and user actions
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4">
                <SearchInput placeholder="Search activity logs..." />
            </div>

            {/* Table */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Actor</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead className="hidden md:table-cell">Details</TableHead>
                                <TableHead className="hidden sm:table-cell whitespace-nowrap">Timestamp</TableHead>
                            </TableRow>
                        </TableHeader>
                    <TableBody>
                        {activityLogs.length === 0 ? (
                            <TableRow>
                                    <TableCell colSpan={2} className="text-center py-12 sm:col-span-3 md:col-span-4">
                                    <div className="flex flex-col items-center gap-3">
                                        <Activity className="h-12 w-12 text-muted-foreground" />
                                        <div>
                                            <h3 className="text-lg font-semibold text-foreground">No activity logs found</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Try adjusting your search criteria
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            activityLogs.map((log) => (
                                <ActivityLogDetailsModal key={log.id} activityLog={log}>
                                    <TableRow className="cursor-pointer hover:bg-muted/50 transition-transform duration-95">
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <User className="h-4 w-4 text-primary" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="font-medium text-foreground truncate">{log.actor.name}</div>
                                                    <div className="text-sm text-muted-foreground truncate">{log.actor.email}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="text-xs">
                                                {log.summary}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell max-w-xs">
                                            <div className="text-sm text-muted-foreground truncate" title={log.verbose}>
                                                {log.verbose}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground hidden sm:table-cell whitespace-nowrap">
                                            {formatDateTime(log.createdAt)}
                                        </TableCell>
                                    </TableRow>
                                </ActivityLogDetailsModal>
                            ))
                        )}
                    </TableBody>
                </Table>
                </div>
            </div>

            {/* Pagination */}
            {pagination && (
                <div className="flex justify-center">
                    <Pagination {...pagination} existingSearchParams={searchParams} />
                </div>
            )}
        </div>
    );
};

export default ActivityLogsTable;