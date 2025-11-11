"use client";

import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ActionButton } from "@/components/action-button";
import { formatDateTime } from "@/lib/formaters";
import Pagination from "@/shared/pagination/component";
import { Calendar, Users, Star, Info, Trash2, ImageIcon } from "lucide-react";
import { deleteEventAction } from "../actions/delete-event";
import Link from "next/link";
import EditEventDialog from "./edit-event-dialog";

interface Event {
  id: number;
  name: string;
  description: string | null;
  date: Date;
  attendeesCount: number | null;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
  bannerImage: {
    id: number;
    url: string;
  } | null;
  images: {
    id: number;
    url: string;
  }[];
  _count: {
    images: number;
  };
}

interface EventsTableProps {
  events: Event[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  searchParams: Record<string, string | string[] | undefined>;
}

const getEventStatus = (event: Event) => {
  const now = new Date();
  const eventDate = new Date(event.date);

  if (eventDate < now) {
    return { label: "Past", color: "bg-gray-100 text-gray-800 border-gray-200" };
  } else {
    return { label: "Upcoming", color: "bg-blue-100 text-blue-800 border-blue-200" };
  }
};


const EventsTable = ({ events, pagination, searchParams }: EventsTableProps) => {

  return (
    <div className="space-y-6">
      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Event</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[200px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-12">
                  <div className="flex flex-col items-center gap-3">
                    <Calendar className="h-12 w-12 text-muted-foreground" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">No events found</h3>
                      <p className="text-sm text-muted-foreground">
                        Try adjusting your filters
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              events.map((event) => {
                const status = getEventStatus(event);
                return (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Calendar className="h-4 w-4 text-primary" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium text-foreground truncate max-w-xs">
                            {event.name}
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            {event.attendeesCount && (
                              <>
                                <Users className="w-3 h-3" />
                                {event.attendeesCount}
                              </>
                            )}
                            {event.isFeatured && (
                              <>
                                <Star className="w-3 h-3 text-yellow-500" />
                                Featured
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{formatDateTime(event.date)}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${status.color} flex items-center gap-1 w-fit`}>
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <EditEventDialog
                          event={{
                            id: event.id,
                            name: event.name,
                            description: event.description,
                            date: event.date.toISOString(),
                            attendeesCount: event.attendeesCount,
                            isFeatured: event.isFeatured,
                            bannerImage: event.bannerImage?.url || null,
                          }}
                        >
                          <Button variant="ghost" size="sm">
                            <Info className="w-3 h-3" />
                            Edit
                          </Button>
                        </EditEventDialog>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin?tab=events&event=${event.id}#images`}>
                            <ImageIcon className="w-3 h-3" />
                            Images
                          </Link>
                        </Button>
                        <ActionButton
                          action={deleteEventAction.bind(null, { id: event.id })}
                          requireAreYouSure
                          areYouSureDescription={`The event "${event.name}" will be permanently deleted. This action cannot be undone.`}
                          yesText="Yes, delete"
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete event</span>
                        </ActionButton>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex justify-center">
          <Pagination {...pagination} existingSearchParams={searchParams} />
        </div>
      )}
    </div>
  );
};

export default EventsTable;