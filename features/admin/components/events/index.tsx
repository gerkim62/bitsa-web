import { Suspense } from "react";
import { getEvents } from "@/features/admin/server/events/get-events";
import { eventsSearchParamsCache } from "@/features/events/search-params/events-search-params";
import EventsTable from "@/features/events/components/events-table";
import EventFilters from "@/features/events/components/event-filters";
import OverlayLoader from "@/components/overlay-loader";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CreateEventDialog from "@/features/events/components/create-event-dialog";

interface EventsAdminTabProps {
  searchParams: Record<string, string | string[] | undefined>;
}

const EventsAdminTab = async ({ searchParams }: EventsAdminTabProps) => {
  const { q, page, limit, type, sortBy, sortOrder } = eventsSearchParamsCache.parse(searchParams);

  // Fetch events
  const eventsResponse = await getEvents({
    q,
    page,
    limit,
    type,
    sortBy,
    sortOrder,
  });

  const events = eventsResponse.data?.payload || [];
  const pagination = eventsResponse.data?.pagination;

  // Calculate counts
  const totalEvents = pagination?.total || 0;
  const upcomingEvents = events.filter(event => new Date(event.date) > new Date()).length;
  const pastEvents = events.filter(event => new Date(event.date) <= new Date()).length;
  const featuredEvents = events.filter(event => event.isFeatured).length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Calendar className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-foreground">Events</h1>
          </div>
          <p className="text-muted-foreground ml-15">
            Create and manage events, upload banners, and track attendance
          </p>
        </div>
        <CreateEventDialog>
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Event
          </Button>
        </CreateEventDialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Events</p>
              <p className="text-3xl font-bold">{totalEvents}</p>
            </div>
            <Calendar className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Upcoming</p>
              <p className="text-3xl font-bold text-blue-600">{upcomingEvents}</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Past Events</p>
              <p className="text-3xl font-bold text-gray-600">{pastEvents}</p>
            </div>
            <Calendar className="w-8 h-8 text-gray-600" />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Featured</p>
              <p className="text-3xl font-bold text-yellow-600">{featuredEvents}</p>
            </div>
            <Calendar className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <Suspense fallback={<OverlayLoader isLoading />}>
        <EventFilters />
      </Suspense>

      {/* Table */}
      <EventsTable
        events={events}
        pagination={pagination || {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrev: false
        }}
        searchParams={searchParams}
      />
    </div>
  );
};

export default EventsAdminTab;