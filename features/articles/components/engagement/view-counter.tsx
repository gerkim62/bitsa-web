"use client";

import { useEffect } from "react";
import { useSessionStorage } from "@uidotdev/usehooks";

import { recordViewAction } from "../../actions/record-view";

interface ViewCounterProps {
  articleId: number;
  slug: string;
}

export function ViewCounter({ articleId, slug }: ViewCounterProps) {
  const sessionKey = `article-view-${slug}`;
  const [hasViewed, setHasViewed] = useSessionStorage(sessionKey, false);

  useEffect(() => {
    if (hasViewed) return;

    const recordView = async () => {
      try {
        // Record the view
        await recordViewAction({
          articleId,
          slug,
        });

        // Mark as viewed in session storage
        setHasViewed(true);
      } catch (error) {
        console.error("Failed to record view:", error);
      }
    };

    recordView();
  }, [articleId, slug, hasViewed, setHasViewed]);

  // This component returns null as per requirements
  return null;
}