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
- Browse: Main listing page with horizontal filter bar and 4-column responsive grid layout
- Individual car detail modals

**Filter Architecture**: Two-tier filtering system:
- Horizontal filter bar for quick access to common filters (make, model, year, transmission)
- Advanced filter sidebar/sheet for detailed filtering including price range, mileage, and model-specific features
- Dynamic model selection based on selected make (fetched from API)
- BMW G80 M3 Enthusiast Options: Context-aware filtering that appears when BMW + G80 M3 are selected, including 11 specific options (Executive Package, Driving Assistance Professional Package, Parking Assistance Package, Carbon Fiber Exterior Package, Laser Lights, Carbon Bucket Seats, Full Leather Upholstery, Ventilated Seats, Drive Recorder, M Shadowline Lights, Extended Shadowline Trim)
- State synchronization between horizontal bar and advanced filters using React useEffect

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
- Seeded with 10 cars including 3 BMW G80 M3s with distinct option packages and unique images

**Development Features**:
- Request/response logging middleware
- Vite integration for HMR in development
- Custom error handling and validation
- Static asset serving via Express middleware (attached_assets served at /assets route)
- Stock and generated images served for car listings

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
- `DetailedCarCard`: Vertical card design optimized for grid layout with image on top and content below
- `CarGrid`: 4-column responsive grid (1 col mobile, 2 tablet, 3 desktop, 4 XL screens)
- `CarDetailModal`: Full-screen modal with image carousel and complete specifications
- `FilterSidebar`: Advanced filtering with range sliders, checkboxes, and model-specific enthusiast options
- `HorizontalFilterBar`: Quick filter controls with dynamic make/model dropdowns fetched from API
- `Header`: Sticky navigation with integrated search

**Design Patterns**:
- Lift-on-hover animations for interactive elements (hover-elevate utility class)
- Badge system for featured/premium designations
- Aspect ratio preservation for images (4:3)
- Mobile-first responsive design with breakpoint-specific layouts
- Context-aware filtering (enthusiast options only appear for specific make/model combinations)
- Vertical card layout with flex-col and h-full for uniform grid heights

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