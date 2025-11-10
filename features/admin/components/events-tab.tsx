import { Suspense } from "react";
import EventsAdminTab from "./events";
import OverlayLoader from "@/components/overlay-loader";

const EventsTab = async ({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  return (
    <Suspense fallback={<OverlayLoader isLoading />}>
      <EventsAdminTab searchParams={searchParams} />
    </Suspense>
  );
};

export default EventsTab;