import { getAnnouncements } from '@/features/announcements/server/get-announcements';
import { AnnouncementModal } from '@/features/announcements/components/announcement-modal';
import { Badge } from '@/components/ui/badge';
import { Megaphone, Clock, ChevronRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ErrorUI } from '@/components/error-ui';
import Pagination from '@/shared/pagination/component';
import { announcementsSearchParamsCache } from '@/features/announcements/search-params/announcements-search-params';

export const dynamic = "force-dynamic";

interface AnnouncementsPageProps {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function AnnouncementsPage({ searchParams }: AnnouncementsPageProps) {
	const resolvedSearchParams = await searchParams;
	const parsedParams = announcementsSearchParamsCache.parse(resolvedSearchParams);
	const filters = {
		page: parsedParams.page,
		limit: parsedParams.limit,
	};
	const result = await getAnnouncements(filters);
	const announcements = result?.data?.success ? result.data.payload : [];
	const pagination = result?.data?.pagination;    // Show error UI if the action failed
    if (!result?.data?.success) {
        return (
            <div className="min-h-screen bg-background">
                <ErrorUI
                    title="Failed to load announcements"
                    subtitle="We couldn't load the announcements at this time. Please try again."
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section - Only show when there are announcements */}
            {announcements.length > 0 && (
                <section className="relative overflow-hidden bg-linear-to-br from-primary/8 via-background to-secondary/8 border-b border-border/50">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/8 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
                    </div>

                    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 max-w-7xl">
                        <div className="text-center space-y-4">
                            <div hidden  className="inline-block">
                                <Badge variant="secondary" className="text-xs px-4 py-1.5 gap-2 shadow-sm">
                                    <Megaphone className="w-3.5 h-3.5" />
                                    Latest Updates
                                </Badge>
                            </div>

                            <div className="space-y-3">
                                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                                    <span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                                        Announcements
                                    </span>
                                </h1>
                                <div className="flex items-center justify-center gap-2.5">
                                    <div className="h-px w-10 bg-linear-to-r from-transparent to-border" />
                                    <Megaphone className="w-4 h-4 text-primary animate-pulse" />
                                    <div className="h-px w-10 bg-linear-to-l from-transparent to-border" />
                                </div>
                            </div>

                            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                Stay informed with the latest updates from BITSA
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {/* Announcements List */}
            <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 max-w-5xl">
                {announcements.length > 0 ? (
                    <div className="space-y-3">
                        {announcements.map((announcement, index) => (
                            <AnnouncementModal key={announcement.id} announcement={announcement}>
                                <div
                                    className="group relative cursor-pointer overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-forwards"
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    {/* Animated gradient border effect */}
                                    <div className="absolute inset-0 bg-linear-to-r from-primary/20 via-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg blur-sm" />

                                    {/* Main content container */}
                                    <div className="relative bg-background border border-border/60 rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.99]">
                                        {/* Accent bar with gradient */}
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary via-primary/80 to-primary/60 group-hover:w-1.5 transition-all duration-300" />

                                        {/* Corner accent */}
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                        {/* Content */}
                                        <div className="relative p-4 md:p-5 pl-5 md:pl-6">
                                            {/* Header section */}
                                            <div className="flex items-start justify-between gap-3 mb-2">
                                                <div className="flex-1 min-w-0">
                                                    {/* Title with icon */}
                                                    <div className="flex items-center gap-2.5 mb-1.5">
                                                        <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                                            <Megaphone className="w-4 h-4 text-primary" />
                                                        </div>
                                                        <h3 className="text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 truncate flex-1">
                                                            {announcement.title}
                                                        </h3>
                                                        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                                                    </div>

                                                    {/* Timestamp */}
                                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground ml-10.5">
                                                        <Clock className="w-3 h-3" />
                                                        <time className="group-hover:text-foreground transition-colors duration-300">
                                                            {formatDistanceToNow(new Date(announcement.createdAt), { addSuffix: true })}
                                                        </time>
                                                    </div>
                                                </div>

                                                {/* Status badge */}
                                                <div className="shrink-0 mt-0.5">
                                                    <Badge
                                                        variant="secondary"
                                                        className="text-xs px-2.5 py-0.5 bg-primary/10 text-primary border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                                                    >
                                                        New
                                                    </Badge>
                                                </div>
                                            </div>

                                            {/* Content preview */}
                                            <div className="ml-10.5">
                                                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 mb-2">
                                                    {announcement.content}
                                                </p>

                                                {/* Read more indicator */}
                                                <div className="flex items-center gap-1 text-xs text-primary/70 group-hover:text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                                                    <span>Read full announcement</span>
                                                    <ChevronRight className="w-3 h-3" />
                                                </div>
                                            </div>

                                            {/* Hover effect line */}
                                            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                        </div>
                                    </div>
                                </div>
                            </AnnouncementModal>
                        ))}
                    </div>
                ) : (
                    <div className="relative overflow-hidden bg-background border border-border/60 rounded-xl p-12 text-center">
                        {/* Background decoration */}
                        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

                        {/* Content */}
                        <div className="relative">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted/50 mb-6">
                                <Megaphone className="w-10 h-10 text-muted-foreground/50" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-foreground">
                                No announcements at the moment
                            </h3>
                            <p className="text-muted-foreground max-w-md mx-auto mb-4">
                                    We&apos;ll post important updates and notifications here.
                            </p>
                        </div>
                    </div>
                )}
            </section>

            {/* Pagination */}
            {pagination && (
                <div className="mt-12 flex justify-center">
                    <Pagination {...pagination} existingSearchParams={resolvedSearchParams} />
                </div>
            )}
        </div>
    );
}
