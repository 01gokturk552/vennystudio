# Venny Studio - Premium Creative Agency Website

A modern, fully responsive corporate website for Venny Studio, a creative advertising, media, event management and brand collaboration agency.

## Features

### Public Website
- **Navigation Bar**: Fixed, transparent navigation with smooth scrolling
- **Hero Section**: Cinematic full-width hero with dramatic design
- **Services Section**: 5 premium service cards with elegant gold line icons
- **About Us**: Company information with elegant layout
- **Projects**: Portfolio with category filtering and hover effects
- **Statistics**: Animated number counters
- **Partnerships**: Logo grid for business partners
- **Contact Form**: Professional contact form with database integration
- **Footer**: Sophisticated black footer with all required elements

### Admin Panel
- **Secure Authentication**: Login system with session management
- **Dashboard Overview**: Statistics and recent activity
- **Project Management**: Full CRUD operations for projects
- **Content Management**: Edit homepage headings, descriptions, and statistics
- **Media Management**: File upload interface (Neon Object Storage ready)
- **Contact Management**: View and manage incoming inquiries
- **Partnership Management**: Add, edit, and remove partners

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Neon (Lakebase Postgres)
- **Authentication**: Custom session-based auth
- **Storage**: Neon Object Storage (configured)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Neon account (or use the provided database)

### Installation

1. Clone the repository and navigate to the project directory:
```bash
cd vennystudio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
The `.env.local` file is already configured with Neon credentials.

4. Set up the database:
```bash
npx tsx scripts/setup-db.ts
npx tsx scripts/create-admin.ts
npx tsx scripts/seed-projects.ts
npx tsx scripts/seed-partners.ts
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Admin Access

- **URL**: http://localhost:3000/admin
- **Email**: admin@vennystudio.com
- **Password**: VennyStudio2024!

⚠️ **Important**: Change the admin password after first login!

## Project Structure

```
vennystudio/
├── src/
│   ├── app/
│   │   ├── admin/           # Admin panel pages
│   │   ├── api/             # API routes
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # React components
│   └── lib/
│       └── auth/            # Authentication utilities
├── scripts/                 # Database setup scripts
├── public/                  # Static assets
├── neon.ts                  # Neon configuration
├── schema.sql               # Database schema
└── package.json
```

## Database Schema

The database includes the following tables:
- `projects` - Portfolio projects
- `services` - Service offerings
- `statistics` - Website statistics
- `partners` - Business partners
- `contact_inquiries` - Contact form submissions
- `homepage_content` - Editable homepage content
- `admin_users` - Admin user accounts

## Customization

### Colors
Edit `src/app/globals.css` to customize the color scheme:
- `--background`: Primary background (#050505)
- `--foreground`: Text color (#FFFFFF)
- `--secondary-background`: Secondary background (#111111)
- `--accent`: Accent color (#F5C400)
- `--secondary-text`: Secondary text (#A5A5A5)

### Content
Use the admin panel at `/admin/dashboard/content` to edit:
- Hero section headings
- About section content
- Statistics values

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables from `.env.local`
4. Deploy

### Environment Variables Required
- `DATABASE_URL` - Neon database connection string
- `NEON_AUTH_BASE_URL` - Neon Auth base URL
- `NEON_AUTH_COOKIE_SECRET` - Cookie secret for sessions
- `AWS_ACCESS_KEY_ID` - Neon Object Storage access key
- `AWS_SECRET_ACCESS_KEY` - Neon Object Storage secret key
- `AWS_ENDPOINT_URL_S3` - Neon Object Storage endpoint
- `AWS_REGION` - AWS region

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

Copyright © 2024 Venny Studio. All rights reserved.
