# Premium Enthusiast Car Marketplace

## Overview

A premium car listing platform designed for enthusiast vehicles, featuring advanced filtering capabilities and detailed vehicle specifications. The application combines the visual impact of high-quality automotive photography with sophisticated search and filtering tools, inspired by Bring a Trailer's presentation style and CarGurus' filtering sophistication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript and Vite as the build tool

**UI Component System**: Shadcn/ui components built on Radix UI primitives, providing accessible and customizable UI elements including dialogs, dropdowns, sliders, and form controls

**Styling**: Tailwind CSS with custom design tokens matching the premium automotive aesthetic:
- Primary color: Crimson (#DC143C) for CTAs and featured badges
- Accent color: Gold (#FFD700) for premium listings
- Dark backgrounds (#1A1A1A) for headers and navigation
- Custom spacing units (2, 4, 6, 8) for consistency

**Typography**: Custom font stack using Montserrat for headings and Open Sans for body text, loaded via Google Fonts

**State Management**: TanStack Query (React Query) for server state management with custom query client configuration

**Routing**: Wouter for lightweight client-side routing

**Key Pages**:
- HomePage: Hero section with search and feature highlights
- Browse: Main listing page with horizontal filter bar and detailed car cards
- Individual car detail modals

**Filter Architecture**: Two-tier filtering system:
- Horizontal filter bar for quick access to common filters (make, model, year, price)
- Advanced filter sidebar/sheet for detailed filtering including mileage, transmission, and model-specific features
- Dynamic model selection based on selected make
- Feature-based filtering that appears contextually (e.g., BMW M3 packages)

### Backend Architecture

**Runtime**: Node.js with Express.js server

**API Design**: RESTful endpoints with query parameter-based filtering:
- `/api/cars` - List all cars with optional filter parameters
- `/api/cars/:id` - Get individual car details
- `/api/makes` - Get available makes
- `/api/models/:make` - Get models for specific make

**Data Layer**: 
- In-memory storage implementation (`MemStorage`) for development
- Designed to support database migration (Drizzle ORM configured for PostgreSQL)
- Storage interface pattern allows swapping implementations without changing business logic

**Development Features**:
- Request/response logging middleware
- Vite integration for HMR in development
- Custom error handling and validation

### Database Schema (via Drizzle ORM)

**Cars Table**:
- Core attributes: make, model, year, price, mileage, transmission
- Visual details: exteriorColor, interiorColor, images (array)
- Features: feature list (array), isFeatured, isPremium flags
- Additional: VIN, description, location

**Users Table**: Basic authentication structure (username, password)

**Migration Strategy**: Drizzle Kit configured for PostgreSQL with schema-first approach

### Component Architecture

**Reusable Components**:
- `CarCard`: Compact card view with hover effects for grid display
- `DetailedCarCard`: Expanded horizontal card with more information
- `CarGrid`: Responsive grid layout (3 columns desktop, 2 tablet, 1 mobile)
- `CarDetailModal`: Full-screen modal with image carousel and complete specifications
- `FilterSidebar`: Advanced filtering with range sliders and checkboxes
- `HorizontalFilterBar`: Quick filter controls for primary attributes
- `Header`: Sticky navigation with integrated search

**Design Patterns**:
- Lift-on-hover animations for interactive elements
- Badge system for featured/premium designations
- Aspect ratio preservation for images (4:3)
- Mobile-first responsive design with breakpoint-specific layouts

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL provider (via `@neondatabase/serverless`)
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL dialect
- **Express.js**: Web application framework
- **Vite**: Build tool and development server

### UI Component Libraries
- **Radix UI**: Unstyled, accessible component primitives (accordion, dialog, dropdown, select, slider, etc.)
- **Shadcn/ui**: Pre-styled components built on Radix UI
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel/slider functionality for image galleries

### Styling & Utilities
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx/tailwind-merge**: Class name utilities

### Form Management
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **@hookform/resolvers**: Validation resolver for React Hook Form

### State & Data Fetching
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight routing library

### Development Tools
- **TypeScript**: Type safety across the application
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **Replit plugins**: Development tooling for Replit environment (cartographer, dev banner, runtime error modal)

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express (configured but not actively used)