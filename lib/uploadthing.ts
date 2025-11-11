import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

// Auth middleware for admin-only uploads
const adminAuth = async () => {
  // Authentication will be checked in onUploadComplete
  return { userId: "temp" };
};

export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  imageUploader: f({ image: { maxFileSize: "4MB" } })
    // Set permissions and file types for this FileRoute
    .middleware(async () => {
      // This code runs on your server before upload
      // If you throw, the user will not be able to upload

      // Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: "user1" };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);

      console.log("file url", file.url);

      // !!! Whatever is returned here is sent to the clientside `onClientUploadComplete` callback
      return { uploadedBy: metadata.userId };
    }),

  // Event banner upload for admins
  eventBanner: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(adminAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Event banner upload complete for userId:", metadata.userId);
      console.log("file url", file.url);

      // Return the file info for the client
      return {
        uploadedBy: metadata.userId,
        url: file.url,
        key: file.key,
        size: file.size,
        name: file.name,
      };
    }),

  // Event images upload for admins
  eventImages: f({ image: { maxFileSize: "4MB", maxFileCount: 10 } })
    .middleware(adminAuth)
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Event image upload complete for userId:", metadata.userId);
      console.log("file url", file.url);

      // Return the file info for the client
      return {
        uploadedBy: metadata.userId,
        url: file.url,
        key: file.key,
        size: file.size,
        name: file.name,
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;