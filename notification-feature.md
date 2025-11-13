create user notification for these scenarios:

article engagements:(in app)
Article Status Changes: Notify authors when their article status changes (PENDING_REVIEW → PUBLISHED or REJECTED)
New Comments: Notify article authors when someone comments on their articles
Article Likes: Notify authors when someone likes their articles

Administrative Actions: (in app)
Role Changes: Notify users when their role is changed by an admin (e.g., REGULAR → ADMIN)

Content Management (in app)
New Announcements: Notify all users when announcements are posted
New Events: Notify users when new upcoming event

User Account & Profile 
Email Verification: Send verification emails during registration (email)
Password Reset: Send password reset emails (email)
Profile security Updates: Notify users of successful security profile changes (email, in app)
Login Notifications: Alert users of new login sessions from different devices/locations (in app, email)

The codebase already has:
A Notification Prisma model for in-app notifications
Email sending infrastructure via Gmail/Nodemailer
The notification system would likely need both in-app notifications (stored in database) and email notifications for important events.