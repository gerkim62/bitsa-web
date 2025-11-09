# Events Admin Implementation Progress

## Server Functions
- [ ] Create get-events.ts server function with ADMIN auth, pagination, and filtering (by date, featured status)

## Server Actions
- [ ] Create create-event.ts action with schema validation and cache purge
- [ ] Create update-event.ts action with schema validation and cache purge
- [ ] Create delete-event.ts action with schema validation and cache purge
- [ ] Create add-event-images.ts action for uploading multiple images to existing events using UploadThing

## Zod Schemas
- [ ] Create event.ts schemas (create, update, filter, pagination) with proper validation
- [ ] Include validation for event fields: name, description, date, attendeesCount, isFeatured
- [ ] Include file upload validation for bannerImage and images arrays

## Components
- [ ] Install DiceUI file upload component: `pnpx shadcn@latest add "https://diceui.com/r/file-upload"`
- [ ] Create events/index.tsx main component with table/list view
- [ ] Create events/event-filters.tsx filter component (date range, featured status)
- [ ] Create events/events-table.tsx table component with sorting and pagination
- [ ] Create events/event-form.tsx form component for adding/editing events (name, description, date, attendeesCount, isFeatured)
- [ ] Create events/event-details-modal.tsx detailed view modal
- [ ] Create events/event-images-manager.tsx component using DiceUI FileUpload with UploadThing integration for banner and multiple images
- [ ] Create events/delete-event-dialog.tsx confirmation dialog for deletion

## UploadThing Integration
- [ ] Update FileRouter in lib/uploadthing.ts to add event-specific routes (eventBanner, eventImages)
- [ ] Add middleware authentication for admin-only uploads
- [ ] Implement onUploadComplete callbacks to return file URLs for database storage
- [ ] Create uploadthing utilities in lib/uploadthing.ts for event image uploads

## Integration
- [ ] Add events tab to admin page (app/admin/page.tsx)
- [ ] Update admin search params to include "events" tab
- [ ] Add events route to admin sidebar navigation
- [ ] Test event CRUD operations (create, read, update, delete)
- [ ] Test image upload functionality for banner and additional images using DiceUI + UploadThing
- [ ] Test filtering and pagination functionality

## Database & Cache
- [ ] Verify Event model in Prisma schema (provided with File relations for bannerImage and images array)
- [ ] Ensure cache purging works correctly for event changes
- [ ] Add proper indexing for event queries (date, isFeatured, createdAt)
- [ ] Verify File model relations for bannerImage and images array work with UploadThing URLs