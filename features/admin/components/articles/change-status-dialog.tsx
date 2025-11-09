"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { changeArticleStatus } from "../../actions/articles/change-article-status";
import { useAction } from "next-safe-action/hooks";
import { toast } from "sonner";
import { Settings } from "lucide-react";

interface ChangeStatusDialogProps {
  articleId: number;
  currentStatus: "PUBLISHED" | "PENDING_REVIEW" | "REJECTED";
  articleTitle: string;
}

const ChangeStatusDialog = ({ articleId, currentStatus, articleTitle }: ChangeStatusDialogProps) => {
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);
  const router = useRouter();

  const { execute, isPending } = useAction(changeArticleStatus, {
    onSuccess: (result) => {
      if (result.data?.success) {
        toast.success(result.data.message);
        setOpen(false);
        router.refresh();
      } else {
        toast.error(result.data?.message || "Failed to update status");
      }
    },
    onError: (error) => {
      toast.error("An error occurred while updating the status");
      console.error(error);
    },
  });

  const handleSubmit = () => {
    if (selectedStatus === currentStatus) {
      setOpen(false);
      return;
    }

    execute({ id: articleId, status: selectedStatus });
  };

  const statusOptions = [
    { value: "PUBLISHED", label: "Published" },
    { value: "PENDING_REVIEW", label: "Pending Review" },
    { value: "REJECTED", label: "Rejected" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-2" />
          Change Status
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change Article Status</DialogTitle>
          <DialogDescription>
            Update the status for &quot;{articleTitle}&quot;. This action will be logged in the activity log.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">New Status</label>
            <Select value={selectedStatus} onValueChange={(value: "PUBLISHED" | "PENDING_REVIEW" | "REJECTED") => setSelectedStatus(value)}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isPending}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isPending || selectedStatus === currentStatus}
          >
            {isPending ? "Updating..." : "Update Status"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ChangeStatusDialog;