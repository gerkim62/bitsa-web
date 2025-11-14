"use client";

import { useState } from "react";

import { useRouter } from "nextjs-toploader/app";
import { Button } from "@/components/ui/button";
import {
  Credenza,
  CredenzaBody,
  CredenzaContent,
  CredenzaDescription,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/credenza";
import { changeArticleStatus } from "../../actions/articles/change-article-status";
import { useAction } from "next-safe-action/hooks";
import { toast } from "sonner";
import { Settings } from "lucide-react";

interface ChangeStatusDialogProps {
  articleId: number;
  currentStatus: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW" | "REJECTED";
  articleTitle: string;
  children?: React.ReactNode;
}

const ChangeStatusDialog = ({ articleId, currentStatus, articleTitle, children }: ChangeStatusDialogProps) => {
  const [open, setOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<"DRAFT" | "PUBLISHED" | "REJECTED" | "PENDING_REVIEW" | null>(null);
  const router = useRouter();

  const { execute, isPending } = useAction(changeArticleStatus, {
    onSuccess: (result) => {
      if (result.data?.success) {
        toast.success(result.data.message);
        setOpen(false);
        setPendingAction(null);
        router.refresh();
      } else {
        toast.error(result.data?.message || "Failed to update status");
        setPendingAction(null);
      }
    },
    onError: (error) => {
      toast.error("An error occurred while updating the status");
      setPendingAction(null);
      console.error(error);
    },
  });

  const handlePublish = () => {
    setPendingAction("PUBLISHED");
    execute({ id: articleId, status: "PUBLISHED" });
  };

  const handleReject = () => {
    setPendingAction("REJECTED");
    execute({ id: articleId, status: "REJECTED" });
  };

  const handleUnpublish = () => {
    setPendingAction("PENDING_REVIEW");
    execute({ id: articleId, status: "PENDING_REVIEW" });
  };

  return (
    <Credenza open={open} onOpenChange={setOpen}>
      <CredenzaTrigger asChild>
        {children || (
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Change Status
          </Button>
        )}
      </CredenzaTrigger>
      <CredenzaContent className="max-w-md">
        <CredenzaHeader>
          <CredenzaTitle>Change Article Status</CredenzaTitle>
          <CredenzaDescription>
            Update the status for &quot;{articleTitle}&quot;. This action will be logged in the activity log.
          </CredenzaDescription>
        </CredenzaHeader>

        <CredenzaBody className="space-y-4 pb-4">
          <div>
            <label className="text-sm font-medium">Current Status</label>
            <p className="text-sm text-muted-foreground mt-1">
              {currentStatus.replace("_", " ")}
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handlePublish}
              disabled={isPending || currentStatus === "PUBLISHED"}
              className="flex-1"
              variant={currentStatus === "PUBLISHED" ? "secondary" : "default"}
            >
              {isPending && pendingAction === "PUBLISHED" ? "Publishing..." : "Publish"}
            </Button>
            <Button
              onClick={handleReject}
              disabled={isPending || currentStatus === "REJECTED"}
              className="flex-1"
              variant={currentStatus === "REJECTED" ? "secondary" : "destructive"}
            >
              {isPending && pendingAction === "REJECTED" ? "Rejecting..." : "Reject"}
            </Button>
            <Button
              onClick={handleUnpublish}
              disabled={isPending || currentStatus !== "PUBLISHED"}
              className="flex-1"
              variant="outline"
            >
              {isPending && pendingAction === "PENDING_REVIEW" ? "Unpublishing..." : "Unpublish"}
            </Button>
          </div>
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
};

export default ChangeStatusDialog;