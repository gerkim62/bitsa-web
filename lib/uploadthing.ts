import { createUploadthing, type FileRouter } from "uploadthing/next";
import { getServerSessionWithCaching } from "./cached-auth-fns";

const f = createUploadthing();

// Auth middleware for admin-only uploads
const adminAuth = async () => {
  const session = await getServerSessionWithCaching();

  if (!session) {
    throw new Error("Unauthorized");
  }

  if (session.user.role !== "ADMIN") {
    throw new Error("Admin access required");
  }

  return { userId: session.user.id, userEmail: session.user.email };
};

// Auth middleware for regular users
const userAuth = async () => {
  const session = await getServerSessionWithCaching();

  if (!session) {
    throw new Error("Unauthorized");
  }

  return { userId: session.user.id, userEmail: session.user.email };
};

export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  imageUploader: f({ image: {} })
    // Set permissions and file types for this FileRoute
    .middleware(userAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);

      console.log("file url", file.ufsUrl);

      // !!! Whatever is returned here is sent to the clientside `onClientUploadComplete` callback
      return { uploadedBy: metadata.userId };
    }),

  // Event banner upload for admins
  eventBanner: f({ image: {} })
    .middleware(adminAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Event banner upload complete for userId:", metadata.userId);
      console.log("file url", file.ufsUrl);

      // Return the file info for the client
      return {
        uploadedBy: metadata.userId,
        url: file.ufsUrl,
        key: file.key,
        size: file.size,
        name: file.name,
      };
    }),

  // Event images upload for admins
  eventImages: f({ image: { maxFileCount: 20 } })
    .middleware(adminAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Event image upload complete for userId:", metadata.userId);
      console.log("file url", file.ufsUrl);

      // Return the file info for the client
      return {
        uploadedBy: metadata.userId,
        url: file.ufsUrl,
        key: file.key,
        size: file.size,
        name: file.name,
      };
    }),

  // Leadership image upload for admins
  leadershipImage: f({ image: {} })
    .middleware(adminAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Leadership image upload complete for userId:", metadata.userId);
      console.log("file url", file.ufsUrl);

      // Return the file info for the client
      return {
        uploadedBy: metadata.userId,
        url: file.ufsUrl,
        key: file.key,
        size: file.size,
        name: file.name,
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;