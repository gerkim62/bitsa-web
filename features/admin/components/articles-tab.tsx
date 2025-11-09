import { Suspense } from "react";
import ArticlesAdminTab from "./articles";

const ArticlesTab = async ({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  return (
    <Suspense fallback={<div>Loading articles...</div>}>
      <ArticlesAdminTab searchParams={searchParams} />
    </Suspense>
  );
};

export default ArticlesTab;