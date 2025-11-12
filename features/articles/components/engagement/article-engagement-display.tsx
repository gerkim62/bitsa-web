"use client";

import { useState } from "react";
import { Heart, MessageCircle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAction } from "next-safe-action/hooks";
import { likeArticleAction } from "../../actions/like-article";
import { unlikeArticleAction } from "../../actions/unlike-article";
import { ArticleEngagement } from "../../schemas/engagement";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import AuthDialog from "@/features/auth/components/auth-dialog";

interface ArticleEngagementDisplayProps {
  articleId: number;
  initialEngagement: ArticleEngagement;
  onCommentClick?: () => void;
}

export function ArticleEngagementDisplay({
  articleId,
  initialEngagement,
  onCommentClick,
}: ArticleEngagementDisplayProps) {
  const [engagement, setEngagement] = useState(initialEngagement);
  const { data: session } = authClient.useSession();
  const isAuthenticated = !!session?.user;

  const { execute: executeLike, isPending: isLikePending } = useAction(likeArticleAction, {
    onSuccess: ({ data }) => {
      if (data?.success) {
        setEngagement(prev => ({
          ...prev,
          likesCount: prev.likesCount + 1,
          isLikedByUser: true,
        }));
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
        setEngagement(prev => ({
          ...prev,
          likesCount: prev.likesCount - 1,
          isLikedByUser: false,
        }));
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
    <div className="flex items-center gap-4 py-4 border-t">
      {isAuthenticated ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLikeToggle}
          disabled={isPending}
          className={`gap-2 ${
            engagement.isLikedByUser
              ? "text-red-500 hover:text-red-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${engagement.isLikedByUser ? "fill-current" : ""}`}
          />
          {engagement.likesCount}
        </Button>
      ) : (
        <AuthDialog>
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <Heart className="h-4 w-4" />
            {engagement.likesCount}
          </Button>
        </AuthDialog>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={onCommentClick}
        className="gap-2 text-muted-foreground hover:text-foreground"
      >
        <MessageCircle className="h-4 w-4" />
        {engagement.commentsCount}
      </Button>

      <div className="text-sm text-muted-foreground flex items-center gap-1">
        <Eye className="h-4 w-4" />
        {engagement.viewsCount} views
      </div>
    </div>
  );
}