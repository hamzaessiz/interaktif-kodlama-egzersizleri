# İnteraktif Eğitim Platformu - C# & Python Learning Platform

## Overview

A comprehensive multi-language interactive learning platform inspired by Rustlings, designed to teach programming fundamentals through hands-on exercises in both C# and Python. The platform provides a flexible layout with exercise instructions, code editor with syntax highlighting, real-time test feedback, and resizable panels. Users progress through categorized exercises covering variables, conditionals, loops, functions, and data structures, with progress tracked via database persistence. Features include full-screen editing mode with bottom console panel, input dialogs for interactive code execution, and strict role-based access control.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR
- Wouter for lightweight client-side routing
- Split into `/client` directory with clear separation from server code

**UI Component Strategy**
- Shadcn UI component library (New York style variant) for consistent design system
- Radix UI primitives providing accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- CSS custom properties for theming (light/dark mode support)
- Material Design principles adapted for educational coding platform

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local React state for UI interactions (theme, modals, editor state)
- No global state library - component composition and prop drilling preferred

**Code Editor Implementation**
- Custom syntax highlighting for C# using regex pattern matching
- Manual textarea-based editor (not Monaco/CodeMirror) for simplicity
- Features: line numbers, syntax highlighting, tab support, font size controls
- JetBrains Mono font for code readability

**Layout System**
- Desktop: 60/40 split-screen (instructions+editor / tests+results)
- Responsive collapsible sidebar for exercise navigation
- Mobile-first approach with stacked layouts and tab navigation
- Tailwind spacing units (2, 4, 6, 8) for consistent spacing

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- HTTP server creation via Node's `http` module for potential WebSocket support
- Middleware: JSON parsing, URL encoding, custom logging

**API Design**
- RESTful endpoints under `/api` prefix
- Key routes:
  - `GET /api/exercises` - fetch all exercises with status based on visitor progress
  - `GET /api/exercises/:id` - fetch individual exercise details
  - `POST /api/run-tests` - validate user code against test cases
  - Progress tracking endpoints for save/retrieve operations

**Exercise System**
- Exercise definitions in `server/exercises.ts` with TypeScript interfaces
- Pattern-based validation using regex for C# code testing
- Test cases with expected output and actual comparison
- Progressive unlocking: exercises unlock as previous ones complete

**Build & Deployment**
- ESBuild for server bundling with selective dependency bundling
- Vite for client build
- Production mode serves static files from `dist/public`
- Development mode uses Vite middleware for HMR

### Data Storage

**Database Strategy**
- Drizzle ORM with Neon serverless PostgreSQL
- WebSocket-based connection pooling (@neondatabase/serverless)
- Schema-first approach with TypeScript type inference

**Schema Design**
```typescript
- users: id, username, password (authentication ready but not fully implemented)
- user_progress: id, visitorId, exerciseId, completed, code, completedAt
```

**Dual Storage Pattern**
- `MemStorage` class for in-memory storage (development/testing)
- `DBStorage` class for PostgreSQL persistence (production)
- Abstracted via `IStorage` interface for easy swapping
- Visitor ID system (UUID in localStorage) for anonymous progress tracking without authentication

**Data Persistence Approach**
- User progress tracked per visitor ID (anonymous users)
- Exercise completion state and user code saved to enable resume functionality
- Query-based progress calculation for exercise status (completed/in_progress/locked)

### External Dependencies

**Core UI Libraries**
- @radix-ui/* packages (v1.x) - Accessible component primitives for dialogs, dropdowns, navigation, etc.
- tailwindcss (v3.x) - Utility-first CSS framework
- class-variance-authority - Type-safe variant styling
- lucide-react - Icon library

**Database & ORM**
- @neondatabase/serverless (v0.10.x) - Serverless PostgreSQL driver
- drizzle-orm (v0.39.x) - TypeScript ORM
- drizzle-kit - Schema migrations and push commands
- drizzle-zod - Zod schema generation from Drizzle schemas

**State & Data Fetching**
- @tanstack/react-query (v5.x) - Server state management
- zod - Schema validation

**Development Tools**
- tsx - TypeScript execution for development server
- esbuild - Fast JavaScript bundler for production server build
- vite - Frontend build tool and dev server
- @replit/vite-plugin-* - Replit-specific tooling for error handling and development banners

**Form Handling**
- react-hook-form - Form state management
- @hookform/resolvers - Zod validation integration

**Session Management (Prepared)**
- express-session - Session middleware
- connect-pg-simple - PostgreSQL session store
- Though visitor ID system is currently used instead of full authentication

**Date Utilities**
- date-fns (v3.x) - Date manipulation and formatting

**Router**
- wouter - Lightweight routing library (alternative to React Router)