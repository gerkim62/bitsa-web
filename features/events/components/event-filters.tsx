"use client";

import { useQueryState } from "nuqs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw, Loader2Icon } from "lucide-react";
import { useTransition } from "react";

const EventFilters = () => {
    const [isPending, startTransition] = useTransition();
    const [type, setType] = useQueryState("type", {
        defaultValue: "upcoming",
        startTransition,
        history: "replace",
        shallow: false
    });
    const [sortBy, setSortBy] = useQueryState("sortBy", {
        defaultValue: "date",
        startTransition,
        shallow: false
    });
    const [sortOrder, setSortOrder] = useQueryState("sortOrder", {
        defaultValue: "asc",
        startTransition,
        shallow: false
    });

    const resetFilters = () => {
        setType("upcoming");
        setSortBy("date");
        setSortOrder("asc");
    };

    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-card rounded-lg border">
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Type:</span>
                <Select value={type} onValueChange={setType} disabled={isPending}>
                    <SelectTrigger className="w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Events</SelectItem>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="past">Past</SelectItem>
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
                        <SelectItem value="date">Date</SelectItem>
                        <SelectItem value="createdAt">Created</SelectItem>
                        <SelectItem value="name">Name</SelectItem>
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
                        <SelectItem value="asc">Ascending</SelectItem>
                        <SelectItem value="desc">Descending</SelectItem>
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

export default EventFilters;