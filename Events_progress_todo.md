# Events Admin Implementation Progress

## Server Functions
- [ ] Create get-events.ts server function with ADMIN auth, pagination, and filtering (by date, featured status)

## Server Actions
- [ ] Create create-event.ts action with schema validation and cache purge
- [ ] Create update-event.ts action with schema validation and cache purge
- [ ] Create delete-event.ts action with schema validation and cache purge

## Zod Schemas
- [ ] Create event.ts schemas (create, update, filter, pagination) with proper validation
- [ ] Include validation for event fields: name, description, date, attendeesCount, isFeatured
- [ ] Include file upload validation for bannerImage

## Components
- [ ] Create events/index.tsx main component with table/list view
- [ ] Create events/event-filters.tsx filter component (date range, featured status)
- [ ] Create events/events-table.tsx table component with sorting and pagination (include link to ?tab=images&event=eventid for image management)
- [ ] Create events/event-form.tsx form component for adding/editing events (name, description, date, attendeesCount, isFeatured, bannerImage using UploadThing like profile-form.tsx)
- [ ] Create events/event-details-modal.tsx detailed view modal
- [ ]use ActionButton with requireAreyOUSURE for deletion

## UploadThing Integration
- [ ] Update FileRouter in lib/uploadthing.ts to add eventBanner route
- [ ] Add middleware authentication for admin-only uploads
- [ ] Implement onUploadComplete callbacks to return file URLs for database storage

## Integration
- [ ] Add events tab to admin page (app/admin/page.tsx)
- [ ] Update admin search params to include "events" tab
- [ ] Add events route to admin sidebar navigation
- [ ] Test event CRUD operations (create, read, update, delete)
- [ ] Test banner image upload functionality using UploadThing (like profile-form.tsx)
- [ ] Test filtering and pagination functionality

## Database & Cache
- [ ] Verify Event model in Prisma schema (provided with File relation for bannerImage)
- [ ] Ensure cache purging works correctly for event changes
- [ ] Add proper indexing for event queries (date, isFeatured, createdAt)
- [ ] Verify File model relation for bannerImage works with UploadThing URLs