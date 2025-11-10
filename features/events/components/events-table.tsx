"use client";

import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Credenza, CredenzaContent, CredenzaTrigger, CredenzaHeader, CredenzaTitle, CredenzaBody } from "@/components/credenza";
import { formatDateTime } from "@/lib/formaters";
import Pagination from "@/shared/pagination/component";
import { Calendar, Users, Star, Info, Trash2, ImageIcon } from "lucide-react";
import { deleteEventAction } from "../actions/delete-event";
import Link from "next/link";
import Image from "next/image";
import { useAction } from "next-safe-action/hooks";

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

// Dialog component for showing event details
const EventDetailsDialog = ({ event }: { event: Event }) => (
  <Credenza>
    <CredenzaTrigger asChild>
      <button className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
        <Info className="w-3 h-3" />
        Details
      </button>
    </CredenzaTrigger>
    <CredenzaContent className="sm:max-w-2xl">
      <CredenzaHeader>
        <CredenzaTitle>{event.name}</CredenzaTitle>
      </CredenzaHeader>
      <CredenzaBody className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>Status: {getEventStatus(event).label}</span>
          {event.isFeatured && (
            <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 flex items-center gap-1">
              <Star className="w-3 h-3" />
              Featured
            </Badge>
          )}
        </div>

        {event.description && (
          <div>
            <p className="text-sm font-medium mb-2">Description</p>
            <p className="text-sm text-muted-foreground">{event.description}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium mb-1">Date</p>
            <p className="text-muted-foreground">{formatDateTime(event.date)}</p>
          </div>
          <div>
            <p className="font-medium mb-1">Attendees</p>
            <p className="text-muted-foreground">
              {event.attendeesCount ? `${event.attendeesCount} expected` : "Not specified"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium mb-1">Created</p>
            <p className="text-muted-foreground">{formatDateTime(event.createdAt)}</p>
          </div>
          <div>
            <p className="font-medium mb-1">Updated</p>
            <p className="text-muted-foreground">{formatDateTime(event.updatedAt)}</p>
          </div>
        </div>

        {event.bannerImage && (
          <div>
            <p className="text-sm font-medium mb-2">Banner Image</p>
            <div className="relative h-32 w-full overflow-hidden rounded-lg border">
              <Image
                src={event.bannerImage.url}
                alt="Event banner"
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}

        <div className="border-t pt-4">
          <p className="text-sm font-medium mb-2">Images</p>
          <p className="text-sm text-muted-foreground">
            {event._count.images} image{event._count.images !== 1 ? 's' : ''} uploaded
          </p>
          {event._count.images > 0 && (
            <Link
              href={`/admin?tab=events&event=${event.id}#images`}
              className="text-sm text-primary hover:text-primary/80 underline flex items-center gap-1 mt-2"
            >
              <ImageIcon className="w-3 h-3" />
              Manage Images
            </Link>
          )}
        </div>
      </CredenzaBody>
    </CredenzaContent>
  </Credenza>
);

const EventsTable = ({ events, pagination, searchParams }: EventsTableProps) => {
  const { execute: executeDelete } = useAction(deleteEventAction);

  const handleDelete = async (eventId: number, eventName: string) => {
    if (confirm(`Are you sure you want to delete "${eventName}"? This action cannot be undone.`)) {
      executeDelete({ id: eventId });
    }
  };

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
                        <EventDetailsDialog event={event} />
                        <button
                          onClick={() => handleDelete(event.id, event.name)}
                          className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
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