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

interface CreateEventDialogProps {
  children: React.ReactNode;
}

export default function CreateEventDialog({ children }: CreateEventDialogProps) {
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
      <CredenzaContent className={isMobile ? "max-h-[90vh] max-w-2xl" : "max-w-2xl"}>
        <CredenzaHeader>
          <CredenzaTitle>Add New Event</CredenzaTitle>
        </CredenzaHeader>
        <CredenzaBody className={isMobile ? "flex-1 overflow-y-auto" : ""}>
          <EventForm onSuccess={handleSuccess} />
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
}