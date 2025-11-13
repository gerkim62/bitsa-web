import { Suspense } from "react";
import { getEventsForImageSelection } from "../../server/images/get-events-for-image-selection";
import { getEventImages } from "../../server/images/get-event-images";
import { adminImagesSearchParamsCache } from "../../search-params/admin-images-search-params";
import EventSelector from "./event-selector";
import ImageUpload from "./image-upload";
import ImageGrid from "./image-grid";
import OverlayLoader from "@/components/overlay-loader";
import { ImageIcon } from "lucide-react";
import { formatDate } from "@/lib/formaters";
import SearchInput from "@/shared/search/component";

interface ImagesAdminTabProps {
  searchParams: Record<string, string | string[] | undefined>;
}

interface EventData {
  id: number;
  name: string;
  date: Date;
  _count: {
    images: number;
  };
}

interface ImageData {
  id: number;
  url: string;
  name: string;
  sizeBytes: number;
  key: string;
  storageProvider: string;
  createdAt: Date;
  updatedAt: Date;
}

const ImagesAdminTab = async ({ searchParams }: ImagesAdminTabProps) => {
  const { event, q } = adminImagesSearchParamsCache.parse(searchParams);

  // Always fetch events for the selector
  const eventsResponse = await getEventsForImageSelection({ search: q || undefined });
  const events = eventsResponse.data?.success ? eventsResponse.data.payload : [];

  let images: ImageData[] = [];
  let pagination = null;

  // Only fetch images if an event is selected
  if (event) {
    const imagesResponse = await getEventImages({
      eventId: parseInt(event),
      page: 1,
      limit: 20,
    });
    images = imagesResponse.data?.success ? imagesResponse.data.payload : [];
    pagination = imagesResponse.data?.success ? imagesResponse.data.pagination : null;
  }

  const selectedEvent = events.find((eventData: EventData) => eventData.id === parseInt(event || "0"));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <ImageIcon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-foreground">Event Images</h1>
          </div>
          <p className="text-muted-foreground ml-15">
            Upload and manage images for events in the gallery
          </p>
        </div>
      </div>

      {/* Event Selector */}
      <div className="space-y-4">
        <SearchInput placeholder="Search events..." />
        <Suspense fallback={<OverlayLoader isLoading />}>
          <EventSelector events={events} />
        </Suspense>
      </div>

      {/* Conditional Content */}
      {selectedEvent && event ? (
        <div className="space-y-6">
          {/* Event Info */}
          <div className="bg-card p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{selectedEvent.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedEvent._count.images} image{selectedEvent._count.images !== 1 ? 's' : ''} uploaded
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Event Date</p>
                <p className="text-sm font-medium">
                  {formatDate(selectedEvent.date)}
                </p>
              </div>
            </div>
          </div>

          {/* Upload Section */}
          <Suspense fallback={<OverlayLoader isLoading />}>
            <ImageUpload eventId={parseInt(event)} />
          </Suspense>

          {/* Images Grid */}
          <ImageGrid
            images={images}
            pagination={pagination}
            searchParams={searchParams}
          />
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <ImageIcon className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Select an Event
          </h3>
          <p className="text-muted-foreground max-w-md">
            Choose an event from the dropdown above to view and manage its gallery images.
          </p>
        </div>
      )}
    </div>
  );
};

export default ImagesAdminTab;