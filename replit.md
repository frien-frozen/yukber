# YUKBER - Freight Delivery Platform

## Overview

YUKBER is a full-stack freight delivery platform built for the Uzbek market, connecting customers who need cargo transportation with truck drivers. The application features a modern web interface with multilingual support (Uzbek, Russian, English) and follows a clean, minimalist design philosophy inspired by Steve Jobs' principles.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Overall Architecture
The application follows a monorepo structure with a clear separation between client and server:
- **Frontend**: React + TypeScript with Vite build system
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with shadcn/ui components
- **Authentication**: Session-based with bcrypt password hashing

### Directory Structure
```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route components
│   │   ├── contexts/       # React context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions
│   │   └── locales/        # i18n translations
├── server/                 # Express backend
│   ├── routes.ts          # API route definitions
│   ├── storage.ts         # Database abstraction layer
│   └── db.ts              # Database connection
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Database schema definitions
```

## Key Components

### Frontend Components
- **Authentication System**: Login/register forms with user type selection (customer/driver)
- **Dashboard Components**: Separate dashboards for customers and drivers
- **Order Management**: Order creation, tracking, and management components
- **Map Integration**: Google Maps with location search, route planning, and real-time tracking
- **Internationalization**: Multi-language support with react-i18next
- **UI Components**: Custom components built on shadcn/ui and Radix UI

### Backend Components
- **API Layer**: RESTful endpoints for authentication, orders, and user management
- **Database Layer**: Drizzle ORM for type-safe database operations
- **Authentication**: Session-based auth with memory store
- **Storage Interface**: Abstracted database operations for users, orders, and trucks

### Database Schema
- **Users**: Customer and driver profiles with ratings and online status
- **Orders**: Freight orders with pickup/delivery locations, pricing, and status tracking
- **Trucks**: Driver vehicle information and specifications

## Data Flow

### Authentication Flow
1. User registers/logs in through frontend forms
2. Backend validates credentials and creates session
3. Session data stored in memory store
4. Frontend receives user data and updates auth context

### Order Management Flow
1. Customer creates order with pickup/delivery details
2. Order stored in database with "pending" status
3. Available drivers see order requests
4. Driver accepts order, status updates to "accepted"
5. Real-time status updates through API polling

### Driver Workflow
1. Driver sets online/offline status
2. System shows available orders to online drivers
3. Driver accepts/rejects orders
4. Order status tracking and completion

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React 18, React Router (wouter), React Query (TanStack)
- **UI Libraries**: Radix UI primitives, Tailwind CSS, Lucide icons
- **Backend**: Express, bcrypt for password hashing, session middleware
- **Database**: PostgreSQL via Neon, Drizzle ORM, Drizzle Kit for migrations
- **Development**: Vite, TypeScript, ESBuild

### Optional Integrations
- **Firebase**: Configuration present but not actively used (likely for future features)
- **Maps Integration**: Google Maps API integrated with location search, route planning, and real-time navigation
- **Font Awesome**: Icon library for UI elements

## Deployment Strategy

### Development
- Vite dev server for frontend with HMR
- TSX for running TypeScript server in development
- Replit-specific plugins for development environment

### Production Build
- Vite builds client to `dist/public`
- ESBuild bundles server code to `dist/index.js`
- Single Node.js process serves both static files and API

### Database
- PostgreSQL database hosted on Neon
- Drizzle migrations for schema management
- Connection pooling for performance

### Environment Configuration
- Database connection via `DATABASE_URL` environment variable
- Session secret for authentication
- Vite environment variables for client-side config

## Recent Changes

### January 26, 2025 - Comprehensive Dark Theme Implementation
- **Complete Theme System**: Implemented comprehensive dark/light mode toggle with ThemeContext and ThemeSwitcher components
- **Mobile-First Dark Design**: Extended the beautiful mobile dark theme experience to desktop for consistency
- **Universal Theme Support**: All major pages (Home, About, Services, Login, Register) now support both light and dark modes
- **Automatic Persistence**: Theme preference saves to localStorage and respects system preferences
- **Seamless Integration**: Theme switcher integrated into navbar beside language selector for both desktop and mobile
- **Enhanced Accessibility**: Proper color contrast maintained in both themes with dark mode variants for all text elements

## Key Architectural Decisions

### Technology Choices
- **Monorepo Structure**: Chosen for easier development and deployment with shared types
- **TypeScript**: Ensures type safety across frontend and backend
- **Drizzle ORM**: Provides type-safe database operations with excellent TypeScript integration
- **Session-based Auth**: Simpler than JWT for this use case, with memory store for development

### Design Patterns
- **Context Pattern**: React contexts for auth, language, and theme management
- **Repository Pattern**: Storage interface abstracts database operations
- **Component Composition**: Reusable UI components with shadcn/ui
- **Internationalization**: Built-in multi-language support for Uzbek market
- **Theme Architecture**: Context-based theme switching with Tailwind CSS dark mode classes

### Scalability Considerations
- **Database Indexing**: Likely needed for user lookups and order queries
- **Caching Strategy**: In-memory sessions (could be moved to Redis for production)
- **API Design**: RESTful endpoints ready for mobile app integration
- **Modular Architecture**: Clear separation allows for future microservices migration