import { Search } from "lucide-react";
import type { Article } from "../schemas/article";
import { ArticleCard } from "./article-card";
import {
	Empty,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
	EmptyDescription,
} from "@/components/ui/empty";

interface BlogListProps {
	articles: Article[];
	searchQuery?: string;
}

export function BlogList({ articles, searchQuery }: BlogListProps) {
	if (articles.length === 0) {
		return (
			<Empty>
				<EmptyHeader>
					<EmptyMedia variant="icon">
						<Search className="w-6 h-6" />
					</EmptyMedia>
					<EmptyTitle>
						{searchQuery ? "No articles found" : "No articles available"}
					</EmptyTitle>
					<EmptyDescription>
						{searchQuery
							? `No articles match "${searchQuery}". Try a different search term.`
							: "Check back soon for new blog posts and articles."}
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		);
	}

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
			{articles.map((article) => (
				<ArticleCard key={article.id} article={article} />
			))}
		</div>
	);
}
