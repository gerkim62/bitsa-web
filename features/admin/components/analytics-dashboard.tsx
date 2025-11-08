import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Users,
    FileText,
    Calendar,
    Megaphone,
    Crown,
    Clock,
    TrendingUp
} from "lucide-react";
import { AnalyticsData } from "../server/get-analytics";

interface AnalyticsDashboardProps {
    data: AnalyticsData;
}

export function AnalyticsDashboard({ data }: AnalyticsDashboardProps) {
    const metrics = [
        {
            title: "Total Users",
            value: data.totalUsers,
            icon: Users,
            description: "Registered users",
            color: "text-blue-600",
            bgColor: "bg-blue-100 dark:bg-blue-950",
        },
        {
            title: "Total Articles",
            value: data.totalArticles,
            icon: FileText,
            description: `${data.publishedArticles} published`,
            color: "text-green-600",
            bgColor: "bg-green-100 dark:bg-green-950",
        },
        {
            title: "Pending Review",
            value: data.pendingArticles,
            icon: Clock,
            description: "Articles awaiting approval",
            color: "text-orange-600",
            bgColor: "bg-orange-100 dark:bg-orange-950",
        },
        {
            title: "Total Events",
            value: data.totalEvents,
            icon: Calendar,
            description: `${data.featuredEvents} featured`,
            color: "text-purple-600",
            bgColor: "bg-purple-100 dark:bg-purple-950",
        },
        {
            title: "Announcements",
            value: data.totalAnnouncements,
            icon: Megaphone,
            description: "Active announcements",
            color: "text-red-600",
            bgColor: "bg-red-100 dark:bg-red-950",
        },
        {
            title: "Leadership",
            value: data.leadershipMembers,
            icon: Crown,
            description: "Team members",
            color: "text-yellow-600",
            bgColor: "bg-yellow-100 dark:bg-yellow-950",
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-2">Dashboard Overview</h2>
                <p className="text-muted-foreground">Key metrics and statistics for your platform</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {metrics.map((metric) => (
                    <Card key={metric.title} className="transition-all hover:shadow-md">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {metric.title}
                            </CardTitle>
                            <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                                <metric.icon className={`h-4 w-4 ${metric.color}`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{metric.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                {metric.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Quick Actions
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2 mb-2">
                                <Clock className="h-4 w-4 text-orange-600" />
                                <span className="font-medium">Review Articles</span>
                            </div>
                            <Badge variant="secondary" className="bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                                {data.pendingArticles} pending
                            </Badge>
                        </div>

                        <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2 mb-2">
                                <Users className="h-4 w-4 text-blue-600" />
                                <span className="font-medium">Manage Users</span>
                            </div>
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                                {data.totalUsers} total
                            </Badge>
                        </div>

                        <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2 mb-2">
                                <Calendar className="h-4 w-4 text-purple-600" />
                                <span className="font-medium">Events</span>
                            </div>
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                                {data.totalEvents} total
                            </Badge>
                        </div>

                        <div className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-2 mb-2">
                                <Megaphone className="h-4 w-4 text-red-600" />
                                <span className="font-medium">Announcements</span>
                            </div>
                            <Badge variant="secondary" className="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                                {data.totalAnnouncements} total
                            </Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}