# DMS UKC TypeScript

A full-stack application with React frontend and Node.js backend, both using TypeScript.

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui for UI components
- TanStack Query for data fetching
- Axios for HTTP requests

### Backend
- Node.js with Express and TypeScript
- Prisma ORM with MySQL/MariaDB
- mysql2 driver

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+
- MySQL or MariaDB database

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:

**Backend** (`backend/.env`):
```env
# Database
# Note: Password contains a comma, so it's URL encoded as %2C
DATABASE_URL="mysql://root:W1ndowsXP%2C@localhost:3306/dms_ukc_ts"
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:3000
```

3. Set up the database:

The database `dms_ukc_ts` will be created automatically. Run:

```bash
cd backend
npm run db:setup
```

This will:
- Create the database if it doesn't exist
- Generate Prisma client
- Run database migrations

Or run steps individually:
```bash
npm run db:create      # Create database
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate  # Run migrations
```

See `backend/DATABASE_SETUP.md` for detailed setup instructions.

### Development

Run both frontend and backend:
```bash
npm run dev
```

Or run them separately:
```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

### Build

Build both projects:
```bash
npm run build
```

## Project Structure

```
27_dms_ukc_ts/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and axios instance
│   │   └── App.tsx      # Main app component
│   └── package.json
├── backend/           # Node.js application
│   ├── src/
│   │   ├── controllers/ # Business logic
│   │   ├── middleware/  # Custom middleware
│   │   ├── routes/      # Express routes
│   │   ├── lib/         # Utilities (Prisma client)
│   │   └── server.ts    # Express server
│   ├── prisma/          # Prisma schema
│   └── package.json
└── package.json        # Root workspace config
```

## Available Scripts

### Root
- `npm run dev` - Run both frontend and backend in development mode
- `npm run build` - Build both projects

### Frontend
- `npm run dev --workspace=frontend` - Start development server
- `npm run build --workspace=frontend` - Build for production

### Backend
- `npm run dev --workspace=backend` - Start development server with hot reload
- `npm run build --workspace=backend` - Build TypeScript
- `npm run db:create --workspace=backend` - Create database
- `npm run db:setup --workspace=backend` - Complete database setup (create + generate + migrate)
- `npm run prisma:generate --workspace=backend` - Generate Prisma client
- `npm run prisma:migrate --workspace=backend` - Run database migrations
- `npm run prisma:studio --workspace=backend` - Open Prisma Studio

## Notes

- The Prisma MySQL provider works with both MySQL and MariaDB
- Frontend runs on `http://localhost:5173` by default
- Backend runs on `http://localhost:3000` by default
- CORS is configured to allow requests from the frontend dev server

