# DGM Website - Direction Générale de Migration

## Overview

This is the official website for the Direction Générale de Migration (DGM) of the Democratic Republic of Congo. It's an institutional government website built with a modern React frontend and Express backend, designed to provide information about migration services, visa processing, and contact capabilities for citizens and visitors.

The site serves as a public-facing portal for:
- Information about DGM's mission and organizational structure
- Migration services (visas, residency permits, border control)
- News and announcements
- Contact form for inquiries
- Links to the e-Visa portal (evisa.gouv.cd)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Build Tool**: Vite with hot module replacement
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints under `/api/`
- **Rate Limiting**: Custom in-memory rate limiter for contact form (5 requests per minute per IP)
- **Build**: esbuild for production bundling

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` with Zod validation via drizzle-zod
- **Current Storage**: In-memory storage implementation (`MemStorage`) with interface for database migration
- **Database Config**: PostgreSQL connection via `DATABASE_URL` environment variable

### Project Structure
```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # UI components (shadcn/ui + custom)
│   │   ├── pages/       # Route page components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and query client
├── server/          # Express backend
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API route definitions
│   ├── storage.ts   # Data storage layer
│   └── vite.ts      # Vite dev server integration
├── shared/          # Shared types and schemas
│   └── schema.ts    # Drizzle schema + Zod validation
└── migrations/      # Database migrations (Drizzle Kit)
```

### Design System
- **Primary Color**: #3774b6 (institutional blue)
- **Typography**: Inter font family (Google Fonts)
- **Theme**: Light/dark mode support via CSS variables
- **Style Guide**: Documented in `design_guidelines.md`

### Key Design Decisions
1. **Monorepo Structure**: Client and server in single repository with shared types for type safety
2. **Path Aliases**: `@/` for client sources, `@shared/` for shared code
3. **Component Library**: shadcn/ui chosen for accessibility and customization
4. **French Language**: All user-facing content in French (primary audience is DRC)
5. **Mobile-First**: Responsive design with Tailwind breakpoints

### SEO Implementation
- **Per-page metadata**: Each page has unique title, description, and canonical URL
- **Component**: `client/src/components/seo.tsx` dynamically updates document head
- **Open Graph & Twitter**: Meta tags for social sharing
- **Sitemap & Robots**: `/sitemap.xml` and `/robots.txt` generated from API routes

### Security Features
- **Rate Limiting**: Contact API limited to 5 requests per minute per IP
- **Zod Validation**: Server-side input validation on all API endpoints
- **Session Security**: SESSION_SECRET environment variable for secure sessions

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations via `npm run db:push`

### External Services
- **e-Visa Portal**: Links to https://evisa.gouv.cd (external government service)
- **Google Fonts**: Inter and Poppins fonts loaded via CDN

### Key NPM Packages
- `drizzle-orm` / `drizzle-zod`: Database ORM and validation
- `@tanstack/react-query`: Server state management
- `react-hook-form` / `@hookform/resolvers`: Form handling
- `wouter`: Client-side routing
- `express` / `express-session`: HTTP server and sessions
- `zod`: Runtime type validation
- `connect-pg-simple`: PostgreSQL session store (configured but uses memory storage currently)

### Development Tools
- Replit-specific plugins for dev experience (`@replit/vite-plugin-*`)
- TypeScript with strict mode
- Tailwind CSS with PostCSS/Autoprefixer