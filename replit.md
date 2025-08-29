# Overview

This is a sophisticated AI-powered restaurant management system called "Neural Gastronomy" (also referred to as "Chef de Salle Augmenté"). It's a full-stack application that combines a modern React frontend with an Express.js backend, designed to create an intelligent restaurant experience through AI-driven decision making, real-time analytics, and customer personalization.

The system goes beyond a simple restaurant website - it's built as an intelligent operating system for restaurant management that uses artificial intelligence to optimize operations, predict customer behavior, manage inventory, and enhance the dining experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a modern component-based architecture:

- **UI Framework**: React with TypeScript for type safety
- **Styling**: Tailwind CSS with shadcn/ui components for consistent design
- **State Management**: Zustand for client-side state management
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Real-time Communication**: WebSocket integration for live updates

The application is structured with five main pages:
- Home: Hero section with real-time metrics
- Menu: AI-optimized dish display with personalization
- Booking: Reservation management system
- Customer: User profile and loyalty program
- Admin: System monitoring and AI control center

## Backend Architecture
The backend follows a modular Express.js architecture designed for AI integration:

- **Server Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Real-time Communication**: WebSocket server for live data streaming
- **AI Modules**: Modular architecture with separate AI decision-making modules including:
  - Neural Core: Central decision orchestration
  - Customer Prophet: Behavior prediction
  - Price Dominator: Dynamic pricing
  - Menu Alchemist: Menu optimization
  - Demand Oracle: Demand forecasting

The backend uses an in-memory storage system for development, with clear interfaces for database operations including users, restaurants, customers, dishes, bookings, orders, and AI decisions.

## Data Architecture
The system uses a comprehensive PostgreSQL schema with the following key entities:

- **Users**: Authentication and authorization
- **Restaurants**: Establishment settings and metrics
- **Customers**: Guest profiles with behavior tracking
- **Dishes**: Menu items with AI-enhanced metadata
- **Bookings**: Reservation management
- **Orders**: Transaction processing
- **AI Decisions**: Machine learning decision logging

Each entity includes JSONB fields for flexible data storage, enabling the system to adapt and store AI-generated insights without schema changes.

## Real-time Features
The application implements WebSocket-based real-time communication for:

- Live restaurant metrics updates
- Real-time table availability
- Dynamic pricing changes
- Customer behavior notifications
- AI decision broadcasting

## Design System
The application uses a sophisticated design system built on:

- **Component Library**: Radix UI primitives with custom styling
- **Theme System**: CSS variables for consistent theming with dark mode support
- **Typography**: Inter and Playfair Display fonts for modern aesthetics
- **Color Palette**: Gold and red accent colors for premium restaurant branding
- **Animations**: Custom CSS animations and Framer Motion integration

# External Dependencies

## Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing
- **zustand**: Client-side state management
- **drizzle-orm**: Type-safe database ORM
- **@neondatabase/serverless**: PostgreSQL database connectivity

## UI and Styling Dependencies
- **@radix-ui/***: Comprehensive component primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility

## Form and Validation Dependencies
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation and TypeScript integration
- **drizzle-zod**: Database schema to Zod schema conversion

## Development and Build Dependencies
- **vite**: Build tool and development server
- **typescript**: Type safety and development experience
- **express**: Backend web framework
- **ws**: WebSocket implementation for real-time features

The application is configured to use Neon Database for PostgreSQL hosting, with Drizzle Kit for database migrations and schema management. The build process uses Vite for the frontend and esbuild for the backend, optimized for production deployment.