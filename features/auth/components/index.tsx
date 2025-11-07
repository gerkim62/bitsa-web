import { ComponentProps } from "react";
import { SignedIn as _SignedIn } from "./signed-in";
import { SignedOut as _SignedOut } from "./signed-out";
export { UserButton } from "./user-button";
import { Suspense } from "react";
import { ClientOnly } from "@/components/client-only";

export function SignedIn(props: ComponentProps<typeof _SignedIn>) {
  return (
    <ClientOnly>
      <Suspense fallback={null}>
        <_SignedIn {...props} />
      </Suspense>
    </ClientOnly>
  );
}

export function SignedOut(props: ComponentProps<typeof _SignedOut>) {
  return (
    <ClientOnly>
      <Suspense fallback={null}>
        <_SignedOut {...props} />
      </Suspense>
    </ClientOnly>
  );
}
