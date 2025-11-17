import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { ClientOnly } from "@/components/client-only";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/ui/theme-provider";
import OneTapSignIn from "@/features/auth/components/one-tap-signin";
import { ourFileRouter } from "@/lib/uploadthing";
import { app as appConfig } from "@/shared/constants";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import NextTopLoader from "nextjs-toploader";
import { extractRouterConfig } from "uploadthing/server";
import "./globals.css";
import { SignedOut } from "@/features/auth/components";

export const metadata: Metadata = {
  title: appConfig.name ,
  description: `Official website for ${appConfig.name} — announcements, events, blog posts and community resources.`,
};

const font = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <NuqsAdapter>
        <body
          className={`${font.className} antialiased`}
        >
          <NextSSRPlugin
            routerConfig={extractRouterConfig(ourFileRouter)}
          />
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <NextTopLoader />
            <ClientOnly>
              <SignedOut>
              <OneTapSignIn />
              </SignedOut>
            </ClientOnly>
            {children}
            <Toaster />
          </ThemeProvider>
        </body>
      </NuqsAdapter>
    </html>
  );
}
