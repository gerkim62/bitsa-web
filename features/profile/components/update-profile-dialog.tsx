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
import { authClient } from "@/lib/auth-client";

interface UpdateProfileDialogProps {
  children: React.ReactNode;
  initialName: string;
  initialImage?: string | null;
}

export default function UpdateProfileDialog({
  children,
  initialName,
  initialImage,
}: UpdateProfileDialogProps) {
  const [open, setOpen] = React.useState(false);
  const {
    refetch: refetchSession,
  } = authClient.useSession();

  return (
    <Credenza open={open} onOpenChange={setOpen}>
      <CredenzaTrigger asChild>
        {children}
      </CredenzaTrigger>
      <CredenzaContent>
        <CredenzaHeader>
          <CredenzaTitle>Update Profile</CredenzaTitle>
          <CredenzaDescription>
            Update your display name and profile image.
          </CredenzaDescription>
        </CredenzaHeader>
              <CredenzaBody className="pb-4 md:pb-0">
                  <ProfileForm
                      initialName={initialName}
            initialImage={initialImage}
            onSuccess={() => {
              refetchSession();
              setOpen(false);
            }
            }
                  />
              </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
}