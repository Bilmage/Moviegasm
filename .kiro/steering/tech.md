# Technology Stack

## Framework & Runtime
- **Next.js 15.5.3** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript 5** - Type safety and development experience
- **Node.js** - Runtime environment

## Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Headless UI components (@radix-ui/react-*)
- **Lucide React** - Icon library
- **Class Variance Authority (CVA)** - Component variant management
- **Tailwind Merge & clsx** - Conditional class handling

## State Management & API
- **Redux Toolkit (RTK)** - State management
- **RTK Query** - Data fetching and caching
- **React Redux** - React bindings for Redux
- **Redux Persist** - State persistence
- **Axios** - HTTP client for API requests

## Authentication
- **NextAuth.js v4** - Authentication library
- **Google OAuth** - Primary authentication provider
- **JWT Decode** - Token handling

## Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## Common Commands

### Development
```bash
npm run dev          # Start development server (localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues automatically
```

### Docker (if using containerization)
```bash
docker build -t moviegasm .
docker run -p 3000:3000 moviegasm
```

## External APIs
- **TMDB API** - The Movie Database for all movie/TV data
- Images served from `image.tmdb.org` domain