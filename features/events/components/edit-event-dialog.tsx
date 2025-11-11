"use client";

import * as React from "react";
import {
  Credenza,
  CredenzaContent,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaBody,
  CredenzaTrigger,
} from "@/components/credenza";
import EventForm from "./event-form";
import { useIsMobile } from "@/hooks/use-mobile";

interface EditEventDialogProps {
  children: React.ReactNode;
  event: {
    id: number;
    name: string;
    description?: string | null;
    date: string;
    attendeesCount?: number | null;
    isFeatured: boolean;
    bannerImage?: string | null;
  };
}

export default function EditEventDialog({ children, event }: EditEventDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const isMobile = useIsMobile();

  const handleSuccess = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <Credenza open={isOpen} onOpenChange={setIsOpen}>
      <CredenzaTrigger asChild>
        {children}
      </CredenzaTrigger>
      <CredenzaContent className={isMobile ? "h-[90vh] max-w-2xl" : "max-w-2xl"}>
        <CredenzaHeader>
          <CredenzaTitle>Edit Event</CredenzaTitle>
        </CredenzaHeader>
        <CredenzaBody className={isMobile ? "flex-1 overflow-y-auto" : ""}>
          <EventForm initialData={event} onSuccess={handleSuccess} />
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
}