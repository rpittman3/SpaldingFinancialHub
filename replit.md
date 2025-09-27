# Overview

This is a financial services website for Spalding & Partners Financial Services, LLC, a Connecticut-based accounting and tax firm. The application is a full-stack web platform that provides both public-facing marketing pages and administrative functionality for managing clients, deadlines, resources, and contact submissions. The site offers service information, client portals, and business management tools for the accounting practice.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using **React with TypeScript** and follows a component-based architecture:

- **Routing**: Uses `wouter` for client-side routing, providing a lightweight alternative to React Router
- **UI Framework**: Implements **shadcn/ui** components built on top of Radix UI primitives for consistent, accessible design
- **Styling**: Uses **Tailwind CSS** with custom CSS variables for theming and responsive design
- **State Management**: Leverages **React Query (@tanstack/react-query)** for server state management and caching
- **Forms**: Implements **React Hook Form** with **Zod validation** for type-safe form handling
- **Build Tool**: Uses **Vite** for fast development and optimized production builds

## Backend Architecture

The backend follows a **Node.js/Express** architecture pattern:

- **Runtime**: Uses **tsx** for TypeScript execution in development
- **API Structure**: RESTful API endpoints organized in `/api` routes
- **Request Handling**: Express middleware for JSON parsing, CORS, logging, and error handling
- **Database Layer**: Implements a storage abstraction pattern with an in-memory implementation (`MemStorage`) that can be easily replaced with persistent storage
- **File Uploads**: Integrates **Uppy** with cloud storage capabilities for document management

## Data Storage Solutions

The application uses a **dual-layer storage approach**:

- **Database Schema**: Designed with **Drizzle ORM** using PostgreSQL dialect for production-ready data modeling
- **Development Storage**: Currently uses in-memory storage (`MemStorage`) for rapid development and testing
- **Schema Definition**: Centralized schema definitions in the `shared` directory for type safety across frontend and backend
- **Migration Support**: Drizzle migrations configured for database schema evolution

## Authentication and Authorization

The application implements **role-based access patterns**:

- **Client Portal**: Email-based authentication for client access to personal information
- **Admin Dashboard**: Administrative interface for managing clients, deadlines, and resources
- **Object-Level Permissions**: Custom ACL (Access Control List) system for file and resource permissions
- **Session Management**: Credential-based authentication with session handling

## External Dependencies

### Cloud Services
- **Google Cloud Storage**: Document and file storage with custom ACL policies
- **Replit Sidecar**: Authentication service integration for cloud resource access
- **Neon Database**: PostgreSQL hosting service for production database

### UI and Component Libraries
- **Radix UI**: Headless UI components for accessibility and consistency
- **shadcn/ui**: Pre-built component library with Tailwind CSS integration
- **Uppy**: File upload handling with dashboard interface and cloud storage support
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **TypeScript**: Type safety across the entire application stack
- **ESBuild**: Fast JavaScript bundling for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Drizzle Kit**: Database migration and schema management tools