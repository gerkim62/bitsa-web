"use client";

import * as React from "react";
import {
  Credenza,
  CredenzaContent,
  CredenzaDescription,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
    CredenzaBody,
} from "@/components/credenza";
import ProfileForm from "./profile-form";

interface UpdateProfileDialogProps {
  children: React.ReactNode;
  initialName: string;
}

export default function UpdateProfileDialog({
  children,
  initialName,
}: UpdateProfileDialogProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Credenza open={open} onOpenChange={setOpen}>
      <CredenzaTrigger asChild>
        {children}
      </CredenzaTrigger>
      <CredenzaContent>
        <CredenzaHeader>
          <CredenzaTitle>Update Profile</CredenzaTitle>
          <CredenzaDescription>
            Update your display name.
          </CredenzaDescription>
        </CredenzaHeader>
              <CredenzaBody className="pb-4 md:pb-0">
                  <ProfileForm
                      initialName={initialName}
                      onSuccess={() => setOpen(false)}
                  />
              </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
}