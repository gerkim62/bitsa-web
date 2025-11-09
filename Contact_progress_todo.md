# Contact Info Admin Implementation Progress

## Server Functions

- [ ] Create get-contact.ts server function no auth (if not already exists)

## Server Actions

- [ ] Create update-contact.ts action with ADMIN auth with schema validation and cache purge

## Zod Schemas

- [ ] Create contact.ts schemas (create and update) with proper validation

## Components

- [ ] Create contact/index.tsx displayer component for contact info
- [ ] Create contact/edit-contact.tsx dialog component with form

## Integration

- [ ] Add contact tab to admin page (app/admin/page.tsx)
- [✅] Update admin search params to include "contact" tab
- [ ] Test update functionality

## Database & Cache

- [ ] Verify Contact model in Prisma schema (provided)
- [ ] Ensure cache purging works correctly for contact changes
