# Notification Feature Progress Todo

## Overview
Implement user notifications for various scenarios in the application. The system needs both in-app notifications (stored in database) and email notifications for important events.

The codebase already has:
- A Notification Prisma model for in-app notifications
- Email sending infrastructure via Gmail/Nodemailer

## Todo List

- [x] Article Status Changes Notification
  - Implement in-app notification for authors when article status changes (PENDING_REVIEW → PUBLISHED or REJECTED)

- [x] New Comments Notification
  - Implement in-app notification for article authors when someone comments on their articles

- [x] Article Likes Notification
  - Implement in-app notification for authors when someone likes their articles

- [x] Role Changes Notification
  - Implement in-app notification for users when their role is changed by an admin (e.g., REGULAR → ADMIN)

- [ ] New Announcements Notification
  - Implement in-app notification for all users when announcements are posted

- [x] New Events Notification
  - Implement in-app notification for users when new upcoming events are posted

- [x] Email Verification
  - Implement email verification sending during registration

- [x] Password Reset Email
  - Implement password reset email sending

- [x] Profile Security Updates Notification
  - Implement notifications (email and in-app) for users of successful security profile changes

- [x] Login Notifications
  - Implement login notifications (in-app and email) alerting users of new login sessions from different devices/locations