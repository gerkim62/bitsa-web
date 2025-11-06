import "server-only";

import { headers } from "next/headers";
import { cache } from "react";
import { auth } from "./auth";

export const getServerSessionWithCaching = cache(async () =>
  auth.api.getSession({
    headers: await getHeadersSafely(),
  })
);

async function getHeadersSafely() {
  try {
    return await headers();
  } catch {
    // console.log("gracefully handling headers error", _error);
    // During prerendering, headers() throws an error
    // Return empty headers object as fallback
    return new Headers();
  }
}

export { getHeadersSafely };

