# Admin Dashboard Analysis - BITSA Web Application

## **Core Admin Dashboard Features**

### **1. User Management**

- **User Overview**: search users
- **Role Management**: Change user roles (ADMIN ↔ REGULAR)
- **User Statistics**: Total users, active users, new registrations over time

### **2. Content Moderation & Publishing**

#### **Articles Management**

- **Review Queue**: Articles pending review (PENDING_REVIEW status)
- **Publish/Reject Actions**: Approve or reject articles
- **Published Articles**: View and manage all published content
- **Article Analytics**: Views, per article

### **3. Events Administration**

- **Event CRUD**: Create, edit, delete events
- **Image Management**: Upload/manage event banners and gallery images
- **Featured Events**: Mark events as featured for homepage
- **Attendee Tracking**: View and update attendee counts

### **4. Announcements System**

- **Announcement Management**: Create, edit, delete announcements

### **6. Leadership & Contact Management**

- **Leadership Team**: Add/edit/remove team members, reorder display
- **Contact Information**: Update official emails, phone numbers, office hours

### **8. Analytics & Reporting**

- **Dashboard Overview**: Key metrics at a glance
  - Total users, articles, events
- **Content Analytics**: Most popular articles, event attendance


//// copy prisma schemas here (all)

## Prisma Schemas

### schema.prisma
```prisma
generator client {
  provider = "prisma-client-js"
  output   = "../generated"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id
  name          String
  email         String
  emailVerified Boolean   @default(false)
  image         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @default(now()) @updatedAt
  sessions      Session[]
  accounts      Account[]

  @@unique([email])
  @@map("user")

    // OUR ADDITIONS
  role          Role      @default(REGULAR)
  articles     Article[]
  notifications Notification[]
}

enum Role {
  ADMIN
  REGULAR
}

model Session {
  id        String   @id
  expiresAt DateTime
  token     String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  ipAddress String?
  userAgent String?
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([token])
  @@map("session")
}

model Account {
  id                    String    @id
  accountId             String
  providerId            String
  userId                String
  user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  accessToken           String?
  refreshToken          String?
  idToken               String?
  accessTokenExpiresAt  DateTime?
  refreshTokenExpiresAt DateTime?
  scope                 String?
  password              String?
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  @@map("account")
}

model Verification {
  id         String   @id
  identifier String
  value      String
  expiresAt  DateTime
  createdAt  DateTime @default(now())
  updatedAt  DateTime @default(now()) @updatedAt

  @@map("verification")
}
```

### announcement.prisma
```prisma
model Announcement {
    id      Int    @id @default(autoincrement())
    title   String
    content String

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}
```

### article.prisma
```prisma
model Article {
    id    Int    @id @default(autoincrement())
    slug  String @unique
    title String
    body  String

    tags String[]

    author   User          @relation(fields: [authorId], references: [id])
    authorId String
    status   ArticleStatus @default(PENDING_REVIEW)

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}

enum ArticleStatus {
    PUBLISHED
    PENDING_REVIEW
    REJECTED
}
```

### contact.prisma
```prisma
model Contact {
  id Int @id @default(autoincrement())

  // General contact information
  officialEmail String
  supportEmail String
  supportPhone String?

  // Office hours
  officeHours String?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### event.prisma
```prisma
model Event {
    id          Int      @id @default(autoincrement())
    name        String
    description String?
    date        DateTime

    bannerImage File? @relation("BannerImage")
    images         File[] @relation("EventImages")
    attendeesCount Int?

    // Featured event for homepage display
    isFeatured Boolean @default(false)

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}
```

### file.prisma
```prisma
model File {
  id Int @id @default(autoincrement())

  event Event? @relation("EventImages", fields: [eventId], references: [id])
  eventId Int?

  bannerFor Event? @relation("BannerImage", fields: [bannerEventId], references: [id])
  bannerEventId Int? @unique

  name         String
  sizeBytes    Int

  key             String
  url             String
  storageProvider FileStorageProvider
  
  createdAt       DateTime            @default(now())
  updatedAt       DateTime            @updatedAt

  @@unique([key, storageProvider])
}

enum FileStorageProvider {
  UPLOADTHING
}
```

### leadership.prisma
```prisma
model Leadership {
  id Int @id @default(autoincrement())

  name String
  role String // e.g., "President", "Vice President"
  phone String?
  email String?

  // Optional image/avatar
  imageUrl String?

  // Order for display
  displayOrder Int @default(0)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### notification.prisma
```prisma
model Notification {
    id      Int     @id @default(autoincrement())
    title   String
    message String
    isRead  Boolean @default(false)

    recipient   User   @relation(fields: [recipientId], references: [id])
    recipientId String

    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
}
```