# Overview

This is a modern e-commerce web application built as a full-stack TypeScript project. The application provides a complete online shopping experience with user authentication, product browsing, search functionality, shopping cart management, user account management, and a responsive user interface. It's designed as a luxury fashion store called "YB Collection" featuring premium clothing and accessories.

The application follows a monorepo structure with a React frontend, Express.js backend, and in-memory storage for development. The project uses modern web technologies including Vite for development tooling, TailwindCSS for styling, and shadcn/ui for component library.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18 and TypeScript, using a modern component-based architecture. The application leverages:

- **Router**: Wouter for lightweight client-side routing with support for product detail pages, user account pages, and category filtering
- **State Management**: React Context API for authentication and cart state management combined with TanStack Query for server state synchronization
- **Authentication**: Complete user authentication system with React Context for auth state and session management
- **UI Framework**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: TailwindCSS with custom CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

The frontend follows a feature-based organization with reusable components, custom hooks for business logic, and proper separation of concerns between UI components and data fetching logic.

## Backend Architecture
The server-side application uses Express.js with TypeScript in an ESM configuration. Key architectural decisions include:

- **API Design**: RESTful API endpoints for products, cart management, and user authentication with proper HTTP status codes and error handling
- **Authentication**: Secure user authentication with bcrypt password hashing and Express sessions
- **Session Management**: Express sessions for both cart persistence and user authentication state management
- **Storage Layer**: Abstracted storage interface with in-memory storage for development, supporting users, products, and cart management
- **Development Setup**: Hot reloading with Vite integration for seamless full-stack development experience

The backend implements a clean separation between routing logic, business logic, and data access through the storage abstraction pattern.

## Data Schema
The application uses a comprehensive data schema with TypeScript types for type safety. The schema includes:

- **Users**: Stores user account information including name, email, hashed passwords, and account creation timestamps
- **Products**: Stores product information including name, description, pricing, categories, images, sizes, colors, stock levels, and ratings
- **Cart Items**: Manages shopping cart state with user-based or session-based identification, product references, quantities, and selected variants
- **Type Safety**: Zod schemas with Drizzle integration ensure compile-time and runtime safety between data models and application code

The schema design supports user authentication, complex product variants (sizes, colors), and maintains cart state across sessions for both authenticated and anonymous users.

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