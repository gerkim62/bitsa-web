"use client";

import { useQueryState } from "nuqs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { useTransition } from "react";

interface Event {
  id: number;
  name: string;
  date: Date;
  _count: {
    images: number;
  };
}

interface EventSelectorProps {
  events: Event[];
}

const EventSelector = ({ events }: EventSelectorProps) => {
  const [isPending, startTransition] = useTransition();
  const [eventId, setEventId] = useQueryState("event", {
    defaultValue: "",
    startTransition,
    history: "replace",
    shallow: false
  });

  const handleEventChange = (value: string) => {
    if (value === "none") {
      setEventId("");
    } else {
      setEventId(value);
    }
  };

  const currentValue = eventId || "none";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Select Event
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Select
          value={currentValue}
          onValueChange={handleEventChange}
          disabled={isPending}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose an event to manage images...">
              {currentValue !== "none" && events.find(e => e.id.toString() === currentValue) && (
                <div className="flex items-center justify-between w-full">
                  <span>{events.find(e => e.id.toString() === currentValue)?.name}</span>
                  <span className="text-xs text-muted-foreground ml-2">
                    {events.find(e => e.id.toString() === currentValue)?._count.images} images
                  </span>
                </div>
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No event selected</SelectItem>
            {events.map((event) => (
              <SelectItem key={event.id} value={event.id.toString()}>
                <div className="flex items-center gap-4 justify-between min-w-[300px]">
                  <div>
                    <div className="font-medium">{event.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {event._count.images} images
                  </span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  );
};

export default EventSelector;