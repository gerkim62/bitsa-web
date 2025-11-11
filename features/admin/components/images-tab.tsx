import { Suspense } from "react";
import ImagesAdminTab from "./images";
import OverlayLoader from "@/components/overlay-loader";

const ImagesTab = async ({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  return (
    <Suspense fallback={<OverlayLoader isLoading />}>
      <ImagesAdminTab searchParams={searchParams} />
    </Suspense>
  );
};

export default ImagesTab;