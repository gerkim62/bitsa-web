import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z.url(),
    BETTER_AUTH_SECRET: z.string(),
    BETTER_AUTH_URL: z.url(),
    GMAIL_USER: z.email(),
    GOOGLE_APP_PASSWORD: z.string(),
    UPLOADTHING_TOKEN: z.string(),
    GITHUB_CLIENT_ID: z.string(),
    GITHUB_CLIENT_SECRET: z.string(),
    GOOGLE_CLIENT_SECRET: z.string(),
  },
  client: {
    NEXT_PUBLIC_APP_URL: z.url(),
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: z.string(),
  },
  runtimeEnv: {
    DATABASE_URL: process.env["DATABASE_URL"],

    BETTER_AUTH_SECRET: process.env["BETTER_AUTH_SECRET"],
    BETTER_AUTH_URL: process.env["BETTER_AUTH_URL"],

    GMAIL_USER: process.env["GMAIL_USER"],
    GOOGLE_APP_PASSWORD: process.env["GOOGLE_APP_PASSWORD"],

    UPLOADTHING_TOKEN: process.env["UPLOADTHING_TOKEN"],

    NEXT_PUBLIC_APP_URL: process.env["NEXT_PUBLIC_APP_URL"],
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env["NEXT_PUBLIC_GOOGLE_CLIENT_ID"],

    GITHUB_CLIENT_ID: process.env["GITHUB_CLIENT_ID"],
    GITHUB_CLIENT_SECRET: process.env["GITHUB_CLIENT_SECRET"],

    GOOGLE_CLIENT_SECRET: process.env["GOOGLE_CLIENT_SECRET"],
  },
});

export default env;
