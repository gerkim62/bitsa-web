# BITSA Website

Official website for the Bachelor of Information Technology Students Association (BITSA), built for the BITSA Website Hackathon.

## Features

- **User Management**: Registration, login, and profile management
- **Blog**: Article posting, commenting, and analytics
- **Events**: Event listings and management
- **Gallery**: Photo uploads and display
- **Contact**: Contact section with leadership team
- **Admin Dashboard**: Content and user administration
- **Responsive Design**: Optimized for mobile and desktop

## Tech Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS, ShadCN UI
- **Backend**: Next.js API routes and server actions
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Better Auth
- **File Uploads**: UploadThing
- **Email**: Gmail SMTP

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- PostgreSQL database

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gerkim62/bitsa-web.git
   cd bitsa-web
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   - Copy `.env` to `.env.local`
   - Configure the following variables:
     - `DATABASE_URL`: PostgreSQL connection string
     - `BETTER_AUTH_SECRET`: Random secret for auth
     - `BETTER_AUTH_URL`: App URL (e.g., `http://localhost:3000`)
     - `GMAIL_USER`: Gmail address for email
     - `GOOGLE_APP_PASSWORD`: Gmail app password
     - `UPLOADTHING_TOKEN`: UploadThing API token
     - `NEXT_PUBLIC_APP_URL`: Public app URL

4. Set up the database:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Run the development server:
   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
pnpm build
pnpm start
```

## Usage

- Register/login as a user
- Browse blog posts, events, and gallery
- Admins can manage content via `/admin`
- Submit contact inquiries

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push and create a pull request

## License

This project is developed for the BITSA Website Hackathon.
