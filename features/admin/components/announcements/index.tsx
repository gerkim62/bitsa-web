import { ActionButton } from '@/components/action-button';
import { Button } from '@/components/ui/button';
import getAnnouncements from '@/features/admin/server/announcements/get-announcements';
import { formatDateTime } from '@/lib/formaters';
import Pagination from '@/shared/pagination/component';
import { Calendar, Clock, Edit2, Megaphone, Plus, Trash2 } from 'lucide-react';
import AnnouncementDialog from './announcement-dialog';
import CreateAnnouncementDialog from './create-announcement';
import EditAnnouncementDialog from './edit-announcement';
import deleteAnnouncement from '@/features/admin/actions/announcements/delete-announcement';

const AnnouncementsTab = async (
    {

        page,
        limit = 10,
        searchParams
    }: {
        page: number;
            limit?: number;
        searchParams: Record<string, string | string[] | undefined>;
    }
) => {

    console.log(searchParams);
    console.log(page);
    const announcementsResponse = await getAnnouncements({
        page,
        limit,
    });

    console.log('Announcements Response:', announcementsResponse);

    const announcements = announcementsResponse.data?.payload || [];
    const pagination = announcementsResponse.data?.pagination;

    return (
        <div className="">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                                <Megaphone className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <h1 className="text-2xl md:text-4xl font-bold text-foreground">
                                Announcements
                            </h1>
                        </div>
                        <p className="text-muted-foreground ml-15">
                            Keep everyone in the loop with important updates
                        </p>
                    </div>
                    <CreateAnnouncementDialog>
                        <Button className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
                            <Plus className="mr-2 h-5 w-5" />
                            New Announcement
                        </Button>
                    </CreateAnnouncementDialog>
                </div>

                {/* Announcements Grid */}
                {announcements.length === 0 ? (
                    <div className="bg-card rounded-3xl border-2 border-dashed border-border p-16 text-center">
                        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                            <Megaphone className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-3">
                            No announcements yet
                        </h3>
                        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                            Get started by creating your first announcement to share important updates with your users.
                        </p>
                        <CreateAnnouncementDialog>
                            <Button>
                                Add Your First Announcement
                            </Button>
                        </CreateAnnouncementDialog>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {announcements.map((announcement) => (
                            <div
                                key={announcement.id}
                                className="group bg-card rounded-xl p-5 hover:shadow-md transition-all duration-300 border border-border"
                            >
                                {/* Header */}
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <h2 className="text-lg font-bold text-foreground leading-tight flex-1">
                                        {announcement.title}
                                    </h2>
                                    <div className="flex items-center gap-1">
                                        <EditAnnouncementDialog announcement={announcement}>
                                            <button className="w-8 h-8 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors">
                                                <Edit2 className="h-4 w-4 text-muted-foreground" />
                                            </button>
                                        </EditAnnouncementDialog>

                                        <ActionButton
                                            action={deleteAnnouncement.bind(null, {
                                                id: announcement.id,
                                            })}
                                            requireAreYouSure
                                            areYouSureDescription="The selected announcement will be permanently deleted. This action cannot be undone."
                                            yesText="Yes, delete"
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                            <span className="sr-only">Delete announcement</span>
                                        </ActionButton>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="mb-3">
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {announcement.content.length > 150
                                            ? announcement.content.substring(0, 150) + '...'
                                            : announcement.content}
                                        <br />
                                        <AnnouncementDialog announcement={announcement}>
                                            <button className="text-primary font-medium hover:underline uppercase mt-1 block">
                                                view full
                                            </button>
                                        </AnnouncementDialog>
                                    </p>

                                </div>

                                {/* Metadata */}
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="h-3.5 w-3.5" />
                                        <span>{formatDateTime(announcement.createdAt)}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="h-3.5 w-3.5" />
                                        <span>{formatDateTime(announcement.updatedAt)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {pagination && (
                    <div className="mt-8 flex justify-center">
                        <Pagination
                            {...pagination}
                            existingSearchParams={searchParams}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default AnnouncementsTab;