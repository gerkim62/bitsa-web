"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Tag } from "lucide-react";
import type { Article } from "../schemas/article";
import { formatDate } from "@/lib/formaters";

interface ArticleCardProps {
	article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
	const preview = article.body.slice(0, 180) + (article.body.length > 180 ? "..." : "");

	return (
		<Card className="group relative bg-card backdrop-blur-sm rounded-3xl shadow-xl border hover:shadow-2xl transition-all duration-300 overflow-hidden">
			{/* Decorative gradient border effect */}
			<div className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10" />

			<CardContent className="p-6 space-y-4">
				{/* Article Title */}
				<h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 min-h-14">
					{article.title}
				</h3>

				{/* Article Preview */}
				<p className="text-muted-foreground text-sm line-clamp-4 min-h-20">
					{preview}
				</p>

				{/* Tags */}
				{article.tags.length > 0 && (
					<div className="flex flex-wrap gap-2">
						{article.tags.slice(0, 3).map((tag) => (
							<Badge
								key={tag}
								variant="secondary"
								className="flex items-center gap-1 text-xs"
							>
								<Tag className="w-3 h-3" />
								{tag}
							</Badge>
						))}
						{article.tags.length > 3 && (
							<Badge variant="outline" className="text-xs">
								+{article.tags.length - 3} more
							</Badge>
						)}
					</div>
				)}

				{/* Date */}
				<div className="flex items-center gap-2 text-muted-foreground text-sm pt-2 border-t border-border/50">
					<Calendar className="w-4 h-4 text-primary" />
					<span>{formatDate(article.createdAt)}</span>
				</div>
			</CardContent>
		</Card>
	);
}
