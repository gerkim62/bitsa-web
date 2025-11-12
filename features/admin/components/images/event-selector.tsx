"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar, Check, Search } from "lucide-react";
import { useQueryState } from "nuqs";
import { useState, useTransition } from "react";
import { formatDate } from "@/lib/formaters";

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
  const [open, setOpen] = useState(false);

  const handleEventChange = (value: string) => {
    if (value === "none") {
      setEventId("");
    } else {
      setEventId(value);
    }
    setOpen(false);
  };

  const currentValue = eventId || "none";
  const selectedEvent = events.find(e => e.id.toString() === currentValue);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Select Event
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between"
              disabled={isPending}
            >
              {selectedEvent ? (
                <div className="flex items-center justify-between w-full">
                  <span>{selectedEvent.name}</span>
                  <span className="text-xs text-muted-foreground ml-2">
                    {selectedEvent._count.images} images
                  </span>
                </div>
              ) : (
                <span className="text-muted-foreground">Choose an event to manage images...</span>
              )}
              <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0" align="start">
            <Command>
              <CommandInput placeholder="Search events..." />
              <CommandList>
                <CommandEmpty>No event found.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="none"
                    onSelect={() => handleEventChange("none")}
                  >
                    <Check
                      className={`mr-2 h-4 w-4 ${
                        currentValue === "none" ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="text-muted-foreground">No event selected</span>
                  </CommandItem>
                  {events.map((event) => (
                    <CommandItem
                      key={event.id}
                      value={`${event.name} ${formatDate(event.date)}`}
                      onSelect={() => handleEventChange(event.id.toString())}
                    >
                      <Check
                        className={`mr-2 h-4 w-4 ${
                          currentValue === event.id.toString() ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <div className="flex items-center gap-4 justify-between flex-1">
                        <div>
                          <div className="font-medium">{event.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {formatDate(event.date)}
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {event._count.images} images
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </CardContent>
    </Card>
  );
};

export default EventSelector;