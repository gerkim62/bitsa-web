import { ActionButton } from '@/components/action-button';
import { Button } from '@/components/ui/button';
import getLeadership from '@/features/admin/server/leadership/get-leadership';
import { formatDateTime } from '@/lib/formaters';
import Pagination from '@/shared/pagination/component';
import { Calendar, Clock, Edit2, Trash2, User, Users, Plus } from 'lucide-react';
import LeadershipDialog from './leadership-dialog';
import CreateLeadershipDialog from './create-leadership';
import EditLeadershipDialog from './edit-leadership';
import deleteLeadership from '@/features/admin/actions/leadership/delete-leadership';

const LeadershipTab = async (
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
    const leadershipResponse = await getLeadership({
        page,
        limit,
    });

    console.log('Leadership Response:', leadershipResponse);

    const leadership = leadershipResponse.data?.payload || [];
    const pagination = leadershipResponse.data?.pagination;

    return (
        <div className="">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                                <Users className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <h1 className="text-2xl md:text-4xl font-bold text-foreground">
                                Leadership Team
                            </h1>
                        </div>
                        <p className="text-muted-foreground ml-15">
                           BITSA leadership team members
                        </p>
                    </div>
                    <CreateLeadershipDialog>
                        <Button className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
                            <Plus className="mr-2 h-5 w-5" />
                            Add Member
                        </Button>
                    </CreateLeadershipDialog>
                </div>

                {/* Leadership Grid */}
                {leadership.length === 0 ? (
                    <div className="bg-card rounded-3xl border-2 border-dashed border-border p-16 text-center">
                        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                            <Users className="h-12 w-12 text-muted-foreground" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-3">
                            No leaders yet
                        </h3>
                        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                            Add your first leadership team member to get started.
                        </p>
                        <CreateLeadershipDialog>
                            <Button>
                                Add First Member
                            </Button>
                        </CreateLeadershipDialog>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {leadership.map((member) => (
                            <div
                                key={member.id}
                                className="group bg-card rounded-xl p-5 hover:shadow-md transition-all duration-300 border border-border"
                            >
                                {/* Header */}
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <div className="flex items-center gap-4 flex-1">
                                        {member.imageUrl ? (
                                            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-border">
                                                <img
                                                    src={member.imageUrl}
                                                    alt={member.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <User className="h-6 w-6 text-primary" />
                                                </div>
                                        )}
                                        <div>
                                            <h2 className="text-lg font-bold text-foreground leading-tight">
                                                {member.name}
                                            </h2>
                                            <p className="text-sm text-muted-foreground">
                                                {member.role}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <EditLeadershipDialog leadership={member}>
                                            <button className="w-8 h-8 rounded-lg hover:bg-secondary flex items-center justify-center transition-colors">
                                                <Edit2 className="h-4 w-4 text-muted-foreground" />
                                            </button>
                                        </EditLeadershipDialog>

                                        <ActionButton
                                            action={deleteLeadership.bind(null, {
                                                id: member.id,
                                            })}
                                            requireAreYouSure
                                            areYouSureDescription="The selected leadership member will be permanently deleted. This action cannot be undone."
                                            yesText="Yes, delete"
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                            <span className="sr-only">Delete leadership member</span>
                                        </ActionButton>
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="mb-3 space-y-2">
                                    {member.phone && (
                                        <p className="text-sm text-muted-foreground">
                                            <span className="font-medium">Phone:</span> {member.phone}
                                        </p>
                                    )}
                                    <p className="text-sm text-muted-foreground">
                                        <span className="font-medium">Display Order:</span> {member.displayOrder}
                                    </p>
                                    <LeadershipDialog leadership={member}>
                                        <button className="text-primary font-medium hover:underline uppercase mt-1 block">
                                            view details
                                        </button>
                                    </LeadershipDialog>
                                </div>

                                {/* Metadata */}
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar className="h-3.5 w-3.5" />
                                        <span>{formatDateTime(member.createdAt)}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="h-3.5 w-3.5" />
                                        <span>{formatDateTime(member.updatedAt)}</span>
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

export default LeadershipTab;