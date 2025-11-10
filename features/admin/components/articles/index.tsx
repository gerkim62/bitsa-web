import { Suspense } from "react";
import { getAdminArticles } from "@/features/admin/server/articles/get-admin-articles";
import { getArticleCounts } from "@/features/articles/server/get-articles";
import { articlesAdminSearchParamsCache } from "./search-params";
import ArticlesAdminTable from "./article-table";
import ArticlesAdminFilters from "./article-status-filters";
import OverlayLoader from "@/components/overlay-loader";
import { FileText } from "lucide-react";

interface ArticlesAdminTabProps {
  searchParams: Record<string, string | string[] | undefined>;
}

const ArticlesAdminTab = async ({ searchParams }: ArticlesAdminTabProps) => {
  const { status, page, limit, sortBy, sortOrder } = articlesAdminSearchParamsCache.parse(searchParams);

  // Fetch articles and counts in parallel
  const [articlesResponse, countsResponse] = await Promise.all([
    getAdminArticles({
      status,
      page,
      limit,
      sortBy,
      sortOrder,
    }),
    getArticleCounts(),
  ]);

  const articles = articlesResponse.data?.payload || [];
  const pagination = articlesResponse.data?.pagination;
  const counts = countsResponse.data?.payload || {
    all: 0,
    PUBLISHED: 0,
    PENDING_REVIEW: 0,
    REJECTED: 0,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-foreground">Articles</h1>
          </div>
          <p className="text-muted-foreground ml-15">
            Review and manage article submissions
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total</p>
              <p className="text-3xl font-bold">{counts.all}</p>
            </div>
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Published</p>
              <p className="text-3xl font-bold text-green-600">{counts.PUBLISHED}</p>
            </div>
            <FileText className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Unpublished</p>
              <p className="text-3xl font-bold text-yellow-600">{counts.PENDING_REVIEW}</p>
            </div>
            <FileText className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-card p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Rejected</p>
              <p className="text-3xl font-bold text-red-600">{counts.REJECTED}</p>
            </div>
            <FileText className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <Suspense fallback={<OverlayLoader isLoading />}>
        <ArticlesAdminFilters />
      </Suspense>

      {/* Table */}
      <ArticlesAdminTable
        articles={articles}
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

export default ArticlesAdminTab;