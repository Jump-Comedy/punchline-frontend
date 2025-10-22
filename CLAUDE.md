# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` - Starts the Next.js development server on http://localhost:3000
- **Build**: `npm run build` - Builds the application for production
- **Production server**: `npm start` - Starts the production server (requires build first)
- **Testing**: `npm test` - Runs Jest tests
- **Linting**: `npm run lint` - Runs ESLint to check code quality
- **Export**: `npm run export` - Builds and exports static files to `_static` directory

## Architecture Overview

This is a **Next.js 14+ App Router** application with the following key architectural patterns:

### Multi-tenant E-commerce Platform
- **Comedy ticketing platform** that supports multiple venues/brands through domain-based routing
- **Two main user interfaces**: 
  - Store front (`/store/*`) - Customer-facing ticketing and shopping
  - Admin panel (`/admin/*`) - Event management, analytics, marketing tools

### Internationalization
- **Multi-locale support**: English (en-US), French Canadian (fr-CA), Dutch (nl-NL)
- Uses `next-intl` with locale-prefixed routing (`/[locale]/...`)
- Default locale: en-US

### State Management
- **Redux Toolkit** for global state management with these key slices:
  - `cart-slice`: Shopping cart functionality
  - `user-slice`: User authentication state
  - `account-slice`: Account management
  - `region-slice`: Geographic/currency settings
  - Multiple RTK Query API slices for data fetching

### Domain & Routing Strategy
- **Multi-domain architecture**: Different hostnames route to different venue experiences
- Custom middleware handles domain-based redirects and rewrites
- Complex routing with `/e/` (events), `/x/`, `/v/`, `/b/` paths that redirect to external service
- Uses `getRewritePath` utility for domain-to-path mapping

### Key Directories
- **`app/`**: Next.js App Router pages and layouts
  - `[locale]/`: Internationalized routes
  - `admin/`: Admin dashboard pages
  - `b/[domain]/`: Brand-specific store pages
- **`components/`**: Reusable React components (extensive component library)
- **`hooks/`**: Custom React hooks for API calls and business logic
- **`store/`**: Redux store configuration and slices
- **`utils/`**: Utility functions and helpers
- **`models/`**: TypeScript type definitions
- **`guards/`**: Type guard functions for runtime type checking

### Technology Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS, DaisyUI
- **State**: Redux Toolkit, SWR for additional data fetching
- **Forms**: Formik with Yup validation
- **Payment**: Stripe, PayPal integrations
- **Analytics**: Sentry, Google Analytics, Meta Pixel, PostHog
- **Rich Text**: TipTap editor
- **Internationalization**: next-intl with 3 locales

### Testing
- **Jest** with React Testing Library
- Test files follow `*.test.ts` pattern
- Setup includes `jest.setup.js` configuration

### Path Aliases
The project uses TypeScript path mapping:
- `@app/*` → `./app/*`
- `@components/*` → `./components/*`
- `@store/*` → `./store/*`
- `@hooks/*` → `./hooks/*`
- `@models/*` → `./models/*`
- `@utils/*` → `./utils/*`
- `@guards/*` → `./guards/*`