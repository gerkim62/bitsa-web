# Images Admin Implementation Progress

## Server Functions

- [ ] Create get-event-images.ts server function with ADMIN auth, pagination, and event filtering
- [ ] Create get-events-for-image-selection.ts server function to populate event dropdown (only upcoming/past events)
- [ ] Ensure proper cache enrollment for image queries (using enrollToCaching in server functions)

## Server Actions

- [ ] Create upload-event-images.ts action with file validation, UploadThing integration, and cache purge
- [ ] Create delete-event-image.ts action with schema validation, file cleanup, and cache purge

## Zod Schemas

- [ ] Create image-admin.ts schemas (upload validation, delete validation, reorder validation)
- [ ] Include file type validation (images only), size limits, and event association
- [ ] Include validation for UploadThing file metadata

## Components

- [ ] Create images/index.tsx main component with event selector and image grid
- [ ] Create images/event-selector.tsx client component for selecting which event's images to manage (dropdown with search)
- [ ] Create images/image-upload.tsx client component using react-dropzone with progress bar (inspired by sadmann7/file-uploader)
- [ ] Create images/image-grid.tsx component for displaying uploaded images with delete/reorder actions
- [ ] Create images/image-card.tsx component for individual image display with preview modal
- [ ] Create images/delete-image-dialog.tsx dialog for image deletion confirmation
- [ ] Integrate shared pagination component for server-side pagination of images

## UploadThing Integration

- [ ] Update FileRouter in lib/uploadthing.ts to add eventImages route with admin auth middleware
- [ ] Add onUploadComplete callbacks to associate uploaded files with selected event
- [ ] Implement proper file cleanup on deletion (remove from UploadThing storage)
- [ ] Add file type restrictions (images only) and size limits in UploadThing config

## Search Params Integration

- [ ] Create admin/images/search-params.ts using nuqs for event selection and pagination
- [ ] Update admin search params to include "images" tab with event parameter
- [ ] Ensure SSR compatibility with search params on server side
- [ ] Add conditional rendering - show event selector first, only fetch images when event selected

## Integration

- [ ] Add "images" tab to admin page (app/admin/page.tsx) with conditional rendering
- [ ] Update admin search params to include images tab and event parameter
- [ ] Add images route to admin sidebar navigation
- [ ] Test image upload, display, and deletion functionality
- [ ] Test event selection and conditional fetching (no fetch when no event selected)
- [ ] Test pagination and search params persistence

## Database & Cache

- [ ] Verify File model relations work correctly with Event images (many-to-one)
- [ ] Ensure cache purging works correctly for image changes (immediate mode)
- [ ] Add proper indexing for image queries (eventId, createdAt)
- [ ] Verify UploadThing URL storage in File model works with image display

## Security & Permissions

- [ ] Ensure only ADMIN role can access images admin tab
- [ ] Verify UploadThing routes are protected with admin authentication
- [ ] Test that non-admin users cannot upload/delete images
- [ ] Add proper file validation to prevent malicious uploads
- [ ] Verify activity logging for image upload/delete operations

## UI/UX Features

- [ ] Implement drag-and-drop upload zone with visual feedback
- [ ] Add image preview modal with zoom functionality
- [ ] Show upload progress with progress bars
- [ ] Add image reordering with drag-and-drop (optional)
- [ ] Implement responsive grid layout for image display
- [ ] Add loading states and error handling for all operations

## Performance Optimization

- [ ] Implement lazy loading for image grid pagination
- [ ] Add image optimization with Next.js Image component
- [ ] Use proper caching strategies for uploaded images
- [ ] Optimize database queries with proper includes and selects</content>
      <parameter name="filePath">d:\web\bitsa-web\Images_admin_feature_todo_progress.md
