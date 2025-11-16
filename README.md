# BITSA Website

Official website for the Bachelor of Information Technology Students Association (BITSA) at the University of Eastern Africa, Baraton. Built for the BITSA Website Hackathon to serve as a central hub for student engagement, announcements, and community activities.

## Table of Contents

- [Summary](#summary)
- [Features](#features)
  - [Authentication & User Management](#authentication--user-management)
  - [Blog & Articles](#blog--articles)
  - [Events Management](#events-management)
  - [Gallery](#gallery)
  - [Announcements](#announcements)
  - [Contact & Leadership](#contact--leadership)
  - [Admin Dashboard](#admin-dashboard)
  - [Notifications](#notifications)
  - [Activity Logging](#activity-logging)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Database Schema](#database-schema)
- [Contributing](#contributing)

## Summary

This is a full-stack web application built with modern technologies to provide BITSA with a comprehensive digital presence. The platform includes user authentication, content management, event coordination, and administrative tools. It features a responsive design optimized for both desktop and mobile devices, with dark mode support, and a focus on performance, security, and user experience.

The application serves multiple user roles:
- **Regular Users**: Can register, login, read articles, view events, browse gallery, and view leader's contacts.
- **Admins**: Have full access to manage all content and users

## Features

### Authentication & User Management

- **User Registration**: New users can create accounts with email verification
- **Login/Logout**: Secure authentication using Better Auth
- **Profile Management**: Users can update their profiles and view their activity
- **Role-based Access**: Admin and regular user roles with different permissions
- **Session Management**: Secure session handling 

- **Security Notifications**: Users are notified of new logins to their account

- **Device Management**: Users can view logged-in devices and revoke access to unwanted ones

- **Password Management**: Users can change their passwords

**Implementation Details:**
- Uses Better Auth for authentication flows
- Email verification for account activation

### Blog & Articles

- **Article Creation**: Rich text editor for writing articles with tags
- **Article Management**: Draft, pending review, published, and rejected states
- **Comment System**: Users can comment on articles
- **Like System**: Users can like/unlike articles
- **View Tracking**: Automatic view counting for analytics
- **Search & Filtering**: Full-text search support
- **Article Analytics**: View counts, engagement metrics, and author statistics

**Implementation Details:**
- TipTap rich text editor for content creation
- Zod validation for all article data
- Pagination for article listings
- Real-time comment updates
- Moderation workflow for admin approval

### Events Management

- **Event Creation**: Admins can create events with descriptions and dates
- **Image Management**: Upload banner images and event photos
- **Featured Events**: Highlight important events on the homepage
- **Event Gallery**: Automatic gallery creation from event images
- **Attendee Tracking**: Optional attendee count tracking
- **Event Filtering**: Filter by date, type, and featured status

**Implementation Details:**
- UploadThing integration for file uploads
- Image optimization and CDN delivery
- Automatic gallery population from event images
- Responsive image display

### Gallery

- **Event-based Galleries**: Galleries are automatically created from event images
- **Image Organization**: Images grouped by events with metadata
- **Responsive Display**: Optimized viewing on all devices
- **Admin Management**: Upload, organize, and manage gallery images

**Implementation Details:**
- Linked to events for automatic organization
- UploadThing for reliable file storage
- Image optimization for web delivery
- Search and pagination for large galleries

### Announcements

- **Announcement Posting**: Quick announcements for urgent communications
- **Rich Content**: Support for formatted text and links
- **Timeline Display**: Chronological listing with timestamps
- **Modal Details**: Expandable announcement details
- **Admin Management**: Create, edit, and delete announcements

**Implementation Details:**
- Simple CRUD operations
- Real-time updates
- Responsive design with hover effects
- Pagination for long lists

### Contact & Leadership

- **Official Contact Information**: Display BITSA email and office hours
- **Leadership Directory**: President, vice president, and other leaders
- **Contact details**:leaders Direct phone numbers
- **Leadership Profiles**: Photos, roles, and contact details
- **Office Hours**: Display availability information

**Implementation Details:**
- Separate models for contact info and leadership
- Image uploads for leadership profiles
- Direct mailto and tel links
- Responsive card layouts

### Admin Dashboard

- **Overview Dashboard**: Statistics and recent activity
- **User Management**: View, edit, and manage user accounts
- **Content Management**: Manage articles, events, announcements
- **Image Management**: Upload and organize gallery images
- **Leadership Management**: Add/edit leadership team members
- **Contact Management**: Update contact information
- **Activity Monitoring**: View user activity logs
- **Bulk Operations**: Efficient content management tools

**Implementation Details:**
- Tabbed interface
- Real-time data updates
- Search and filtering capabilities
- Bulk delete and edit operations
- Responsive sidebar navigation

### Notifications

- **User Notifications**: System notifications for important updates
- **Read/Unread Status**: Track your notification 
- **Notification Center**: Centralized notification management
- **Automated Notifications**: Triggered by system events

**Implementation Details:**
- Database-backed notification system
- Real-time notification updates

### Activity Logging

- **Comprehensive Logging**: Track all user actions and system events
- **Audit Trail**: Maintain records for security 
- **Admin Monitoring**: View activity logs in admin dashboard
- **Performance Tracking**: Monitor system usage patterns

**Implementation Details:**
- Verbose and summary logging
- Indexed for fast queries
- Automatic log rotation
- Privacy-compliant data handling

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI 
- **State Management**: React hooks with server state
- **Forms**: React Hook Form with Zod validation

### Backend
- **Runtime**: Node.js
- **Framework**: Next.js API routes and Server Actions
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: Better Auth
- **File Storage**: UploadThing
- **Email**: Gmail SMTP

### Development Tools
- **Package Manager**: pnpm
- **Linting**: ESLint
- **Type Checking**: TypeScript
- **Code Formatting**: Prettier (via ESLint)
- **Deployment**: Vercel/Netlify ready

### Key Libraries
- **Validation**: Zod
- **UI**: Radix UI, Lucide Icons
- **Rich Text**: TipTap
- **Search**: Nuqs (URL state management)
- **Caching**: Next.js built-in caching
- **Themes**: next-themes

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- PostgreSQL database
- Gmail account (for email notifications)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/gerkim62/bitsa-web.git
   cd bitsa-web
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   - Create `.env`  file
   - Configure required variables:
     ```env
     DATABASE_URL="postgresql://username:password@localhost:5432/bitsa_db"
     BETTER_AUTH_SECRET="your-secret-key"
     BETTER_AUTH_URL="http://localhost:3000"
     GMAIL_USER="your-email@gmail.com"
     GOOGLE_APP_PASSWORD="your-app-password"
     UPLOADTHING_TOKEN="your-uploadthing-token"
     GITHUB_CLIENT_ID="your-github-client-id"
     GITHUB_CLIENT_SECRET="your-github-client-secret"
     GOOGLE_CLIENT_SECRET="your-google-client-secret"
     NEXT_PUBLIC_APP_URL="http://localhost:3000"
     NEXT_PUBLIC_GOOGLE_CLIENT_ID="your-google-client-id"
     ```

4. **Set up the database:**
   ```bash
   pnpx prisma migrate dev
   pnpx prisma generate
   ```

5. **Run the development server:**
   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
pnpm build
pnpm start
```


## Database Schema

The application uses PostgreSQL with the following main entities:

- **User**: User accounts with roles (ADMIN/REGULAR)
- **Article**: Blog posts with status, tags, and engagement metrics
- **Event**: Events with images and featured status
- **File**: Uploaded images linked to events
- **Announcement**: Simple announcement posts
- **Contact**: Official contact information
- **Leadership**: Leadership team members
- **Notification**: User notifications
- **ActivityLog**: Audit trail of user actions
- **Session/Account**: Authentication data

All models include proper indexing and relationships for optimal performance.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Create a Pull Request

### Development Guidelines

- Follow the established coding rules (no `any`, `as`, `!`, etc.)
- Use TypeScript strictly with proper type safety
- Run `pnpm check` before committing
- Follow the feature-based folder structure
- Use server actions for data mutations
- Implement proper error handling and loading states

### Code Quality

- **Linting**: `pnpm lint`
- **Type Checking**: `pnpm type-check`
- **Full Check**: `pnpm check` (lint + type-check)
- **Build**: `pnpm build`

The project enforces strict coding standards to maintain code quality and prevent common errors.
