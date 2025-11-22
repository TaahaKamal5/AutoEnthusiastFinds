# AutoEnthusiastFinds

A premium car listing platform for enthusiast vehicles with advanced filtering capabilities.

## Prerequisites

- **Node.js** 20.x or higher
- **npm** (comes with Node.js)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will start on **http://localhost:3000**

The server will automatically:
- Seed the database with 10 sample cars
- Start the Express backend
- Serve the React frontend with Vite HMR (Hot Module Replacement)

## Available Scripts

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Build for production
- `npm run start` - Run production build
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database schema (requires DATABASE_URL)

## Current Setup

### In-Memory Storage (Default)

The app currently uses **in-memory storage** (`MemStorage`), which means:
- ✅ No database setup required
- ✅ Data is automatically seeded on startup
- ✅ Data resets when you restart the server
- ✅ Perfect for development and testing

### Database Setup (Optional)

If you want to use a PostgreSQL database:

1. **Set up a database** (Neon, Supabase, or local PostgreSQL)
2. **Create a `.env` file** in the root directory:
   ```env
   DATABASE_URL=postgresql://user:password@host:port/database
   PORT=3000
   ```
3. **Push the schema**:
   ```bash
   npm run db:push
   ```
4. **Update `server/storage.ts`** to use Drizzle ORM instead of `MemStorage`

## Project Structure

```
├── client/          # React frontend
│   └── src/
│       ├── components/  # UI components
│       ├── pages/       # Route pages
│       └── lib/         # Utilities
├── server/          # Express backend
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API routes
│   ├── storage.ts   # Data layer (in-memory)
│   └── seed.ts      # Seed data
├── shared/          # Shared types/schemas
│   └── schema.ts    # Drizzle schemas
└── attached_assets/ # Car images
```

## Features

- 🚗 Browse premium car listings
- 🔍 Advanced filtering (make, model, year, price, mileage, transmission, features)
- 🎯 Context-aware enthusiast options (BMW M3 specific features)
- 📱 Responsive design (mobile, tablet, desktop)
- 🖼️ Image galleries with carousel
- ⚡ Real-time search

## API Endpoints

- `GET /api/cars` - List cars with optional filters
- `GET /api/cars/:id` - Get car by ID
- `GET /api/makes` - Get all makes
- `GET /api/models/:make` - Get models for a make
- `POST /api/cars` - Create car listing
- `PATCH /api/cars/:id` - Update car listing
- `DELETE /api/cars/:id` - Delete car listing

## Environment Variables

Currently optional (only needed for database):

- `DATABASE_URL` - PostgreSQL connection string (for database mode)
- `PORT` - Server port (defaults to 3000)
- `NODE_ENV` - Environment mode (development/production)

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, set a different port:

```bash
PORT=3000 npm run dev
```

### TypeScript Errors

Run type checking:

```bash
npm run check
```

### Missing Images

Car images are served from `/attached_assets/`. Make sure the directory exists and contains the image files referenced in the seed data.

## Development Notes

- The app uses **Vite** for frontend development with HMR
- **TanStack Query** handles API state management
- **Wouter** provides lightweight routing
- **Shadcn/ui** components built on Radix UI
- **Tailwind CSS** for styling

## License

MIT

