# Venny Studio - Agent Guidelines

## Project Overview
Venny Studio is a premium creative agency website built with Next.js, TypeScript, Tailwind CSS, and Neon (Lakebase Postgres). The site features a public-facing website with a secure admin panel for content management.

## Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Neon (Lakebase Postgres)
- **Authentication**: Custom session-based auth (simple cookie-based)
- **Storage**: Neon Object Storage (configured, ready for AWS SDK integration)

## Development Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
```

## Database Setup Scripts
```bash
npx tsx scripts/setup-db.ts          # Create database schema
npx tsx scripts/create-admin.ts      # Create admin user
npx tsx scripts/seed-projects.ts     # Seed sample projects
npx tsx scripts/seed-partners.ts     # Seed sample partners
```

## Environment Variables
Located in `.env.local`:
- `DATABASE_URL` - Neon database connection string
- `NEON_AUTH_BASE_URL` - Neon Auth base URL
- `NEON_AUTH_COOKIE_SECRET` - Cookie secret for sessions
- `AWS_*` - Neon Object Storage credentials

## Admin Credentials
- **URL**: /admin
- **Email**: admin@vennystudio.com
- **Password**: VennyStudio2024!

⚠️ **Security Note**: Change the admin password in production!

## Project Structure
```
src/
├── app/
│   ├── admin/           # Admin panel (protected by middleware)
│   ├── api/             # API routes (public and admin)
│   ├── components/      # Reusable React components
│   └── lib/auth/        # Auth utilities
```

## Color Scheme
- Background: #050505 (pure black)
- Secondary Background: #111111 (dark charcoal)
- Accent: #F5C400 (luxury golden yellow)
- Text: #FFFFFF (white)
- Secondary Text: #A5A5A5 (gray)

## Key Features
- Public website with navigation, hero, services, about, projects, statistics, partners, contact, footer
- Admin panel with dashboard, project management, content management, media management, contact management, partnership management
- Database-backed content for projects, partners, statistics, and contact inquiries
- Responsive design for all screen sizes
- Smooth scrolling and subtle animations

## Authentication
Simple cookie-based authentication:
- Middleware in `src/middleware.ts` protects admin routes
- Session stored in `admin_session` cookie
- API route `/api/auth/sign-in` handles login
- Logout route clears the cookie

## API Routes
- `/api/projects` - GET published projects
- `/api/partners` - GET all partners
- `/api/statistics` - GET statistics
- `/api/contact` - POST contact form submissions
- `/api/admin/*` - Protected admin API routes (CRUD for all content)

## Future Enhancements
- Complete Neon Object Storage integration for file uploads (using AWS SDK)
- Implement image optimization with Next.js Image component
- Add more detailed project pages
- Implement blog/news section
- Add multi-language support
- Implement more advanced authentication (Neon Auth Managed Better Auth)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
