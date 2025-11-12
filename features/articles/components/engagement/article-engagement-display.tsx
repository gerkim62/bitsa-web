"use client";

import { Button } from "@/components/ui/button";
import AuthDialog from "@/features/auth/components/auth-dialog";
import { authClient } from "@/lib/auth-client";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { useAction } from "next-safe-action/hooks";
import { toast } from "sonner";
import { likeArticleAction } from "../../actions/like-article";
import { unlikeArticleAction } from "../../actions/unlike-article";
import { ArticleEngagement } from "../../schemas/engagement";

interface ArticleEngagementDisplayProps {
  articleId: number;
  initialEngagement: ArticleEngagement;
}

export function ArticleEngagementDisplay({
  articleId,
  initialEngagement,
}: ArticleEngagementDisplayProps) {
  const engagement = initialEngagement;
  const { data: session } = authClient.useSession();
  const isAuthenticated = !!session?.user;

  const { execute: executeLike, isPending: isLikePending } = useAction(likeArticleAction, {
    onSuccess: ({ data }) => {
      if (data?.success) {
        // Success handled by optimistic update
      } else {
        toast.error(data?.message || "Failed to like article");
      }
    },
    onError: ({ error }) => {
      toast.error("An error occurred while liking the article");
      console.error(error);
    },
  });

  const { execute: executeUnlike, isPending: isUnlikePending } = useAction(unlikeArticleAction, {
    onSuccess: ({ data }) => {
      if (data?.success) {
        // Success handled by optimistic update
      } else {
        toast.error(data?.message || "Failed to unlike article");
      }
    },
    onError: ({ error }) => {
      toast.error("An error occurred while unliking the article");
      console.error(error);
    },
  });

  const handleLikeToggle = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to like articles");
      return;
    }

    if (engagement.isLikedByUser) {
      executeUnlike({ articleId });
    } else {
      executeLike({ articleId });
    }
  };

  const isPending = isLikePending || isUnlikePending;

  return (
    <div className="py-4 space-y-2">
      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLikeToggle}
            disabled={isPending}
            className={`gap-2 transition-all duration-200 ${
              engagement.isLikedByUser
                ? "text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                : "text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 hover:scale-105"
            } ${isPending ? "opacity-50" : "cursor-pointer active:scale-95"}`}
          >
            <Heart
              className={`size-6 transition-all duration-200 ${
                engagement.isLikedByUser 
                  ? "fill-current animate-in zoom-in-50" 
                  : "hover:scale-110"
              }`}
            />
            <span className="font-medium">{engagement.likesCount} likes</span>
          </Button>
        ) : (
          <AuthDialog>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95"
            >
              <Heart className="size-6 transition-transform hover:scale-110" />
              <span className="font-medium">{engagement.likesCount} likes</span>
            </Button>
          </AuthDialog>
        )}

        <div className="text-sm text-muted-foreground flex items-center gap-2">
          <MessageCircle className="size-4" />
          <span className="font-medium">{engagement.commentsCount} comments</span>
        </div>

        <div className="text-sm text-muted-foreground flex items-center gap-2">
          <Eye className="h-4 w-4" />
          <span className="font-medium">{engagement.viewsCount} views</span>
        </div>
      </div>
      
      {!engagement.isLikedByUser && (
        <p className="text-xs text-muted-foreground pl-1 italic">
          Click the heart to like this article
        </p>
      )}
    </div>
  );
}