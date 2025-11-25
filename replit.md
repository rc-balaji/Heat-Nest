# Heat Nest Fast Foods - Premium Fast Food Landing Page

## Overview

Heat Nest Fast Foods is a luxury-themed single-page restaurant website showcasing a premium fast food menu. The application features an ultra-premium design inspired by high-end food delivery platforms and luxury hotel restaurants, with extensive interactive animations and a food-first visual approach. The site presents the complete menu including non-vegetarian and vegetarian options, a special lifetime offer (Buy 2 Get 1 FREE), and integrated contact/ordering capabilities via WhatsApp and phone.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript using Vite as the build tool and development server

**Routing**: Wouter (lightweight client-side routing library) - currently implements minimal routing with Home page and 404 fallback

**UI Component System**: 
- Radix UI primitives for accessible, unstyled components
- shadcn/ui component library (New York style variant) providing pre-styled components
- Tailwind CSS for utility-first styling with extensive custom design tokens

**Design System**:
- Custom color palette with luxury gold (#C9A961) as primary accent
- Typography hierarchy using Playfair Display (serif) for headlines and Inter/Poppins for body text
- Extensive animation system including custom cursor effects, smoke animations, sparkle particles, and hover states
- Design guidelines emphasize "cinematic luxury" with interactive richness

**State Management**: React Query (@tanstack/react-query) for server state (configured but minimal usage currently)

**Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**Environment-Specific Servers**:
- Development: Vite middleware integration with HMR support
- Production: Static file serving from built assets

**API Structure**: 
- Routing infrastructure prepared in `server/routes.ts` (minimal implementation)
- RESTful API pattern with `/api` prefix convention
- Storage abstraction layer with in-memory implementation as default

**Data Storage Strategy**:
- Interface-based storage abstraction (`IStorage`) allowing swappable implementations
- Default: In-memory storage using JavaScript Maps
- Prepared for PostgreSQL via Drizzle ORM (schema defined but not actively used)

### Database Architecture

**ORM**: Drizzle ORM configured for PostgreSQL

**Schema Design** (Minimal - prepared for future use):
- Users table with UUID primary keys
- Schema-first approach with Zod validation integration
- Migration support configured via drizzle-kit

**Connection**: Neon serverless PostgreSQL driver (@neondatabase/serverless)

**Note**: The application currently uses in-memory storage; database infrastructure is configured but not actively utilized for the restaurant landing page use case.

### Component Structure

**Page Components**:
- `Home.tsx`: Main landing page orchestrating all sections
- `not-found.tsx`: 404 error page

**Feature Components**:
- `HeroSection`: Full-screen hero with gradient overlay, animated flame logo, and smooth scroll CTA
- `SpecialOffer`: Lifetime promotional offer section with animated ribbon and sparkle effects
- `NonVegSection`: Non-vegetarian menu showcase with rice/noodles and appetizers
- `VegSection`: Vegetarian menu display
- `ContactSection`: Business location, phone, Instagram links with click-to-action
- `MenuCard`: Reusable card component for menu items with pricing, badges, and hover effects
- `WhatsAppButton`: Fixed floating action button for WhatsApp orders
- `LuxuryCursor`: Custom cursor with hover and click states (desktop only)

### External Dependencies

**UI & Styling**:
- Tailwind CSS with PostCSS for utility-first styling
- Radix UI suite (20+ component primitives for accessibility)
- shadcn/ui components
- Embla Carousel for potential carousel functionality
- Lucide React for icon system

**Development Tools**:
- Vite with React plugin for fast dev server and optimized builds
- TypeScript for type safety
- ESBuild for production server bundling
- Replit-specific plugins (runtime error modal, cartographer, dev banner)

**Data & Forms**:
- React Query for async state management
- React Hook Form for form handling
- Zod for schema validation
- Drizzle Zod for database schema validation

**Utilities**:
- clsx & tailwind-merge (via cn utility) for conditional class management
- class-variance-authority for component variant management
- date-fns for date manipulation
- nanoid for unique ID generation

**Database** (Configured but minimal usage):
- Neon serverless PostgreSQL
- Drizzle ORM
- connect-pg-simple for session storage capability

**Assets**: Static food imagery stored in `attached_assets/generated_images/` directory, imported directly into components