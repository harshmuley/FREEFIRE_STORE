# TOR-NET :: FF-EDU-MARKET

## Overview

An educational dark web marketplace UI simulation designed to study dark web design patterns and UX. This is a learning-focused project with no real transactions - it demonstrates cyberpunk/terminal-inspired aesthetics with a React frontend and Express backend.

The application features a themed marketplace interface with monospaced typography, green-on-black color schemes, glowing effects, and terminal-style interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui (New York style) with Radix UI primitives
- **Animations**: Framer Motion for transitions and effects
- **Build Tool**: Vite with HMR support

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints prefixed with `/api`
- **Session Storage**: In-memory storage with `MemStorage` class (switchable to PostgreSQL)

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` - shared between frontend and backend
- **Validation**: Zod schemas via drizzle-zod for type-safe validation
- **Migrations**: Drizzle Kit with `db:push` command

### Design System
The application follows a dark-web terminal aesthetic:
- Monospaced typography (JetBrains Mono, Fira Code, Courier)
- Pure black backgrounds with bright green accents
- Glowing border effects and scan-line aesthetics
- Sharp corners (no border-radius on cards)
- HUD-inspired overlays and data feeds

### Project Structure
```
client/           # React frontend
  src/
    components/ui/  # shadcn/ui components
    pages/          # Route components
    hooks/          # Custom React hooks
    lib/            # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Data storage abstraction
shared/           # Shared code between client/server
  schema.ts       # Database schema and types
```

### Development Workflow
- `npm run dev` - Start development server with Vite HMR
- `npm run build` - Build for production (Vite + esbuild)
- `npm run db:push` - Push schema changes to database

## External Dependencies

### Database
- **PostgreSQL**: Required when using database features (configured via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Database toolkit for schema management and queries

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **shadcn/ui**: Pre-styled component library built on Radix

### Animation
- **Framer Motion**: Animation library for React components
- **Embla Carousel**: Carousel/slider functionality

### Development Tools
- **Vite**: Frontend build tool with hot module replacement
- **esbuild**: Server bundling for production
- **Replit plugins**: Dev banner, cartographer, runtime error overlay