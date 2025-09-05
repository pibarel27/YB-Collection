# Overview

This is a modern e-commerce web application built as a full-stack TypeScript project. The application provides a complete online shopping experience with product browsing, search functionality, shopping cart management, and a responsive user interface. It's designed as a luxury fashion store called "LUXE" featuring premium clothing and accessories.

The application follows a monorepo structure with a React frontend, Express.js backend, and PostgreSQL database using Drizzle ORM for data management. The project uses modern web technologies including Vite for development tooling, TailwindCSS for styling, and shadcn/ui for component library.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18 and TypeScript, using a modern component-based architecture. The application leverages:

- **Router**: Wouter for lightweight client-side routing with support for product detail pages and category filtering
- **State Management**: React Context API for cart state management combined with TanStack Query for server state synchronization
- **UI Framework**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: TailwindCSS with custom CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

The frontend follows a feature-based organization with reusable components, custom hooks for business logic, and proper separation of concerns between UI components and data fetching logic.

## Backend Architecture
The server-side application uses Express.js with TypeScript in an ESM configuration. Key architectural decisions include:

- **API Design**: RESTful API endpoints for products and cart management with proper HTTP status codes and error handling
- **Session Management**: Express sessions for cart persistence across user visits without requiring authentication
- **Storage Layer**: Abstracted storage interface allowing for both in-memory development storage and future database implementations
- **Development Setup**: Hot reloading with Vite integration for seamless full-stack development experience

The backend implements a clean separation between routing logic, business logic, and data access through the storage abstraction pattern.

## Database Schema
The application uses PostgreSQL with Drizzle ORM for type-safe database interactions. The schema includes:

- **Products Table**: Stores product information including name, description, pricing, categories, images, sizes, colors, stock levels, and ratings
- **Cart Items Table**: Manages shopping cart state with session-based identification, product references, quantities, and selected variants
- **Type Safety**: Drizzle-generated types ensure compile-time safety between database schema and application code

The schema design supports complex product variants (sizes, colors) and maintains cart state across sessions without requiring user authentication.

# External Dependencies

## UI and Styling
- **shadcn/ui**: Comprehensive component library built on Radix UI primitives for accessible, customizable components
- **Radix UI**: Low-level UI primitives providing accessible foundation components
- **TailwindCSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Modern icon library for consistent iconography

## State Management and Data Fetching
- **TanStack Query**: Powerful data synchronization library for server state management, caching, and background updates
- **React Hook Form**: Performant form library with minimal re-renders and built-in validation

## Database and Backend
- **Drizzle ORM**: Modern TypeScript ORM providing type-safe database operations and migrations
- **Neon Database**: Serverless PostgreSQL database platform for scalable data storage
- **Express.js**: Minimal web framework for building the REST API server

## Development and Build Tools
- **Vite**: Next-generation frontend build tool providing fast development server and optimized production builds
- **TypeScript**: Static type checking for enhanced developer experience and code reliability
- **ESBuild**: Fast JavaScript bundler for server-side code compilation

## Utilities and Validation
- **Zod**: TypeScript schema validation library for runtime type checking and form validation
- **date-fns**: Modern JavaScript date utility library for date manipulation and formatting
- **clsx**: Utility for constructing className strings conditionally