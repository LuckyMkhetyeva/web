# Nguzo Saba Institute Website

## Overview

This is a modern web application for the Nguzo Saba Institute, a transformative educational institution in Khayelitsha, Cape Town. The website serves as the primary digital presence for the institute, showcasing their mission of creating caring community leaders through world-quality education emphasizing justice, STEM education, agriculture, music, and visual arts.

The application is built as a full-stack web platform with a React frontend and Express.js backend, designed to present the institute's story, programs, partnerships, and provide contact information for potential students, partners, and supporters.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Radix UI components with shadcn/ui for accessible, customizable component library
- **Styling**: Tailwind CSS with custom color variables for brand consistency
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for RESTful API development
- **Module System**: ES Modules for modern JavaScript standards
- **Development**: Hot reloading with tsx for TypeScript execution
- **Error Handling**: Centralized error middleware for consistent API responses
- **Logging**: Custom request logging for API endpoints

### Database and ORM
- **Database**: PostgreSQL (configured but not yet implemented)
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Neon Database serverless driver for cloud database connectivity
- **Storage Interface**: Abstract storage layer with in-memory implementation for development

### Authentication and Security
- **Session Management**: Prepared for connect-pg-simple for PostgreSQL session storage
- **User Schema**: Basic user entity with username/password structure
- **Validation**: Zod schemas for runtime type validation

### Development and Build
- **TypeScript Configuration**: Shared types between client and server via path mapping
- **Asset Management**: Vite handles static assets with proper aliasing
- **Environment**: Separate development and production configurations
- **Deployment**: ESBuild for server bundling in production

### UI/UX Design System
- **Design Language**: "New York" style from shadcn/ui
- **Color Scheme**: Custom brand colors including golden yellow, warm amber, rich brown, and deep blue
- **Typography**: Inter and Source Sans Pro fonts for readability
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Radix UI primitives ensure WCAG compliance

### Content Architecture
- **Static Assets**: Organized in attached_assets directory for images and media
- **Component Structure**: Modular React components for each page section
- **Content Sections**: Hero slideshow, statistics, about, video showcase, partners, and contact
- **Media Integration**: YouTube video embedding for institutional content

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with resolvers
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack React Query for server state

### UI Component Library
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives including dialogs, dropdowns, navigation, forms, and data display components
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer for cross-browser compatibility
- **Utilities**: clsx and tailwind-merge for conditional styling, class-variance-authority for component variants

### Database and Backend
- **Database**: Neon Database serverless PostgreSQL
- **ORM**: Drizzle ORM with Drizzle Kit for schema management
- **Validation**: Zod for schema validation and type inference
- **Session Storage**: connect-pg-simple for PostgreSQL session management

### Development Tools
- **Build Tools**: Vite with React plugin, ESBuild for production server bundling
- **TypeScript**: Full TypeScript support across client and server
- **Development Experience**: Replit-specific plugins for enhanced development environment
- **Code Quality**: Path mapping for clean imports and organized code structure

### Third-Party Integrations
- **Video Content**: YouTube embedded player for institutional videos
- **Fonts**: Google Fonts (Inter and Source Sans Pro)
- **External Partners**: Links to partner organizations including UYesu Unathi Projects, Swiss School System, New City Networks, Siyafunda Education Foundation, CoderLevelUp, and Mercer on Mission Computer Science

### Asset Management
- **Images**: Local asset storage with Vite asset handling
- **Icons**: Lucide React for consistent iconography
- **Media**: Support for various image formats and responsive image loading