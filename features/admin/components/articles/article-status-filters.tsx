"use client";

import { useQueryState } from "nuqs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw, Loader2Icon } from "lucide-react";
import { useTransition } from "react";

const ArticlesAdminFilters = () => {
    const [isPending, startTransition] = useTransition();
    const [status, setStatus] = useQueryState("status", {
        defaultValue: "all", startTransition,
        history: "replace",
        shallow: false
    });
    const [sortBy, setSortBy] = useQueryState("sortBy", { defaultValue: "createdAt", startTransition, shallow: false });
    const [sortOrder, setSortOrder] = useQueryState("sortOrder", { defaultValue: "desc", startTransition, shallow: false });

    const resetFilters = () => {
        setStatus("all");
        setSortBy("createdAt");
        setSortOrder("desc");
    };

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-card rounded-lg border">

            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Status:</span>
                <Select value={status} onValueChange={setStatus} disabled={isPending}>
                    <SelectTrigger className="w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Articles</SelectItem>
                        <SelectItem value="PUBLISHED">Published</SelectItem>
                        <SelectItem value="PENDING_REVIEW">Pending Review</SelectItem>
                        <SelectItem value="REJECTED">Rejected</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy} disabled={isPending}>
                    <SelectTrigger className="w-32">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="createdAt">Date Created</SelectItem>
                        <SelectItem value="updatedAt">Date Updated</SelectItem>
                        <SelectItem value="title">Title</SelectItem>
                        <SelectItem value="status">Status</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Order:</span>
                <Select value={sortOrder} onValueChange={setSortOrder} disabled={isPending}>
                    <SelectTrigger className="w-24">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="desc">Newest</SelectItem>
                        <SelectItem value="asc">Oldest</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="sm:ml-auto w-full sm:w-auto"
                disabled={isPending}
            >
                {isPending ? (
                    <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                    <RotateCcw className="w-4 h-4 mr-2" />
                )}
                Reset
            </Button>
        </div>
    );
};

export default ArticlesAdminFilters;