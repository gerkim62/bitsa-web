"use client";

import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ActionButton } from "@/components/action-button";
import {
  Credenza,
  CredenzaContent,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaBody,
  CredenzaTrigger,
} from "@/components/credenza";
import { formatDateTime } from "@/lib/formaters";
import Pagination from "@/shared/pagination/component";
import { Calendar, Users, Star, Info, Trash2, ImageIcon } from "lucide-react";
import { deleteEventAction } from "@/features/admin/actions/events/delete-event";
import Link from "next/link";
import EditEventDialog from "./edit-event-dialog";
import Image from "next/image";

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

// Component for truncated event title display
const EventTitleDisplay = ({ name }: { name: string }) => {
  const MAX_LENGTH = 26;

  if (name.length <= MAX_LENGTH) {
    return <span className="text-left hover:underline cursor-pointer font-medium">{name}</span>;
  }

  const truncatedName = name.substring(0, MAX_LENGTH);

  return (
    <span className="text-left hover:underline cursor-pointer font-medium">
      {truncatedName}...
    </span>
  );
};

// Event Details Dialog Component
interface EventDetailsDialogProps {
  children: React.ReactNode;
  event: Event;
}

const EventDetailsDialog = ({ children, event }: EventDetailsDialogProps) => {
  const status = getEventStatus(event);

  return (
    <Credenza>
      <CredenzaTrigger asChild>
        {children}
      </CredenzaTrigger>
      <CredenzaContent className="max-h-[90vh] sm:max-w-2xl">
        <CredenzaHeader>
          <CredenzaTitle className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            {event.name}
          </CredenzaTitle>
        </CredenzaHeader>
        <CredenzaBody className="flex-1 overflow-y-auto pb-6 space-y-6">
          {/* Status and Featured Badge */}
          <div className="flex items-center gap-3">
            <Badge className={`${status.color} flex items-center gap-1`}>
              {status.label}
            </Badge>
            {event.isFeatured && (
              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 flex items-center gap-1">
                <Star className="w-3 h-3" />
                Featured
              </Badge>
            )}
          </div>

          {/* Description */}
          {event.description && (
            <div>
              <h4 className="font-medium mb-2">Description</h4>
              <div className="max-h-32 overflow-y-auto">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          )}

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-sm mb-1">Date & Time</h4>
                <p className="text-sm text-muted-foreground">
                  {formatDateTime(event.date)}
                </p>
              </div>
              {event.attendeesCount && (
                <div>
                  <h4 className="font-medium text-sm mb-1">Expected Attendees</h4>
                  <p className="text-sm text-muted-foreground">
                    {event.attendeesCount} people
                  </p>
                </div>
              )}
            </div>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-xs mb-1">Last Updated</h4>
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(event.updatedAt)}
                </p>
              </div>
            </div>
          </div>

          {/* Banner Image */}
          {event.bannerImage && (
            <div>
              <h4 className="font-medium mb-2">Banner Image</h4>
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

          {/* Images Count */}
          <div className="border-t pt-4">
            <h4 className="font-medium mb-2">Gallery</h4>
            <p className="text-sm text-muted-foreground">
              <Link
                href={`?tab=images&event=${event.id}`}
                className="inline-flex items-center gap-1 text-primary cursor-pointer bg-primary/5 px-2 py-1 rounded transition-colors font-medium"
              >
                <ImageIcon className="w-3 h-3" />
                Manage {event._count.images} image{event._count.images !== 1 ? 's' : ''} uploaded
              </Link>
            </p>
            {event._count.images > 0 && (
              <Button variant="outline" size="sm" className="mt-2" asChild>
                <Link href={`?tab=images&event=${event.id}`}>
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Manage Images
                </Link>
              </Button>
            )}
          </div>
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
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
                          <div className="font-medium text-foreground">
                            <EventDetailsDialog event={event}>
                              <button className="text-left hover:underline cursor-pointer bg-transparent border-none p-0 font-medium text-primary">
                                <EventTitleDisplay name={event.name} />
                              </button>
                            </EventDetailsDialog>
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
                          <Link href={`?tab=images&event=${event.id}`}>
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