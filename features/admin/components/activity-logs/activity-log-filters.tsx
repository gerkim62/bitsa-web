"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useQueryState } from "nuqs";
import { useTransition } from "react";

const ActivityLogFilters = () => {
  const [isPending, startTransition] = useTransition();

  const [dateFrom, setDateFrom] = useQueryState("dateFrom", { defaultValue: "" });
  const [dateTo, setDateTo] = useQueryState("dateTo", { defaultValue: "" });
  const [actorId, setActorId] = useQueryState("actorId", { defaultValue: "" });
  const [summary, setSummary] = useQueryState("summary", { defaultValue: "" });

  const clearFilters = () => {
    startTransition(() => {
      setDateFrom("");
      setDateTo("");
      setActorId("");
      setSummary("");
    });
  };

  const hasFilters = dateFrom || dateTo || actorId || summary;

  return (
    <div className="bg-card rounded-lg border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        {hasFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearFilters}
            disabled={isPending}
          >
            <X className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="dateFrom">From Date</Label>
          <Input
            id="dateFrom"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            disabled={isPending}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dateTo">To Date</Label>
          <Input
            id="dateTo"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            disabled={isPending}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="actorId">Actor ID</Label>
          <Input
            id="actorId"
            placeholder="Enter actor ID..."
            value={actorId}
            onChange={(e) => setActorId(e.target.value)}
            disabled={isPending}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary">Action Summary</Label>
          <Input
            id="summary"
            placeholder="Enter action summary..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            disabled={isPending}
          />
        </div>
      </div>
    </div>
  );
};

export default ActivityLogFilters;