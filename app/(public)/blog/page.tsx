import { Suspense } from "react";
import { BlogHeader } from "@/features/blog/components/blog-header";
import { BlogList } from "@/features/blog/components/blog-list";
import Pagination from "@/shared/pagination/component";
import { blogSearchParamsCache } from "@/features/blog/search-params/blog-search-params";
import { getFilteredArticles } from "@/features/blog/server/get-filtered-articles";

interface BlogPageProps {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
	const resolvedSearchParams = await searchParams;
	const parsedParams = blogSearchParamsCache.parse(resolvedSearchParams);
	const filters = {
		q: parsedParams.q,
		page: parsedParams.page,
		limit: parsedParams.limit,
	};

	const result = await getFilteredArticles(filters);
	const articles = result?.data?.success ? result.data.payload : [];
	const meta = result?.data?.success ? result.data.pagination : { page: 1, limit: 12, total: 0, totalPages: 0, hasNext: false, hasPrev: false };

	return (
		<div className="min-h-screen bg-background">
			<BlogHeader />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<Suspense
					fallback={
						<div className="text-center py-20">
							<div className="mx-auto w-16 h-16 mb-6">
								<div className="w-full h-full border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
							</div>
							<p className="text-muted-foreground text-lg font-medium">
								Loading articles...
							</p>
							<p className="text-muted-foreground/60 text-sm mt-2">
								Please wait while we fetch the latest articles
							</p>
						</div>
					}
				>
					<BlogList articles={articles} searchQuery={filters.q} />
				</Suspense>
			</div>

			<div className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<Pagination {...meta} existingSearchParams={resolvedSearchParams} />
				</div>
			</div>
		</div>
	);
}
