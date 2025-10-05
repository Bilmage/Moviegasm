# [Project Name]

> A modern, full-stack web application built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/your-project.git
cd your-project

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Run database migrations (if using Prisma)
npx prisma migrate dev

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- ⚡ **Next.js 15** - Latest React framework with App Router
- 🔐 **Authentication** - Secure auth with Better Auth (OAuth + Email/Password)
- 🎨 **Modern UI** - Beautiful components with Tailwind CSS and Radix UI
- 📱 **Responsive Design** - Mobile-first approach
- 🔄 **State Management** - Redux Toolkit with RTK Query
- 🗄️ **Database** - PostgreSQL with Prisma ORM
- 🧪 **Testing** - Jest and React Testing Library
- 🐳 **Docker** - Containerized for easy deployment
- 📊 **Type Safety** - Full TypeScript support
- 🎯 **SEO Optimized** - Meta tags, sitemap, and more
- ♿ **Accessible** - WCAG compliant components
- 🚀 **Performance** - Optimized images, code splitting, caching

## 🛠️ Tech Stack

### Core
- **Framework:** Next.js 15.5+
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS 3+
- **UI Components:** Radix UI
- **Icons:** Lucide React

### State & Data
- **State Management:** Redux Toolkit
- **Data Fetching:** RTK Query
- **State Persistence:** Redux Persist
- **HTTP Client:** Axios

### Authentication & Database
- **Auth:** Better Auth
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Session Storage:** Database sessions

### Development Tools
- **Linting:** ESLint
- **Formatting:** Prettier (optional)
- **Testing:** Jest, React Testing Library
- **Git Hooks:** Husky (optional)

### Deployment
- **Platform:** Vercel (recommended) / Docker
- **CI/CD:** GitHub Actions (optional)
- **Monitoring:** Sentry (optional)

## 📁 Project Structure

```
project-root/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── (auth)/        # Auth routes group
│   │   ├── (protected)/   # Protected routes
│   │   ├── api/           # API routes
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   └── providers/    # Context providers
│   ├── lib/              # Utility functions
│   ├── store/            # Redux store
│   │   ├── api/         # RTK Query APIs
│   │   └── slices/      # Redux slices
│   ├── types/            # TypeScript types
│   └── middleware.ts     # Next.js middleware
├── prisma/               # Database schema
├── .env.example          # Environment variables template
├── .env.local           # Local environment variables (gitignored)
├── docker-compose.yml    # Docker configuration
├── Dockerfile           # Docker image
└── package.json         # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (or Docker)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/your-project.git
   cd your-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your values:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
   BETTER_AUTH_SECRET="your-secret-key"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   # ... other variables
   ```

4. **Setup database**
   ```bash
   # Run migrations
   npx prisma migrate dev
   
   # Generate Prisma Client
   npx prisma generate
   
   # (Optional) Seed database
   npx prisma db seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

Visit [http://localhost:3000](http://localhost:3000)

## 💻 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm test             # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

### Database Commands

```bash
npx prisma studio           # Open Prisma Studio
npx prisma migrate dev      # Create and apply migration
npx prisma migrate reset    # Reset database
npx prisma generate         # Generate Prisma Client
npx prisma db push          # Push schema changes (dev only)
```

### Adding UI Components

This project uses [shadcn/ui](https://ui.shadcn.com). Add components:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
# ... etc
```

### Code Style

- Use TypeScript for all new files
- Follow the existing component structure
- Use Tailwind CSS for styling
- Write tests for new features
- Keep components small and focused
- Use meaningful variable names

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add your feature"

# Push to remote
git push origin feature/your-feature-name

# Create pull request on GitHub
```

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

## 🐳 Docker

### Development with Docker

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Build

```bash
# Build image
docker build -t your-app:latest .

# Run container
docker run -p 3000:3000 --env-file .env.production your-app:latest
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy

Or use Vercel CLI:
```bash
npm install -g vercel
vercel
```

### Docker Deployment

1. Build production image:
   ```bash
   docker build -t your-app:latest .
   ```

2. Run with docker-compose:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Environment Variables

Ensure all required environment variables are set in production:

- `DATABASE_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- OAuth credentials
- API keys
- Other service credentials

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Writing Tests

```typescript
// Example test
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
```

## 📚 Documentation

- [CLAUDE.md](./CLAUDE.md) - Complete template documentation
- [PROJECT_SETUP_GUIDE.md](./PROJECT_SETUP_GUIDE.md) - Detailed setup instructions
- [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - Code snippets and patterns
- [API Documentation](./docs/api.md) - API endpoints (if applicable)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:
- Code follows the project style
- Tests pass (`npm test`)
- Linting passes (`npm run lint`)
- Documentation is updated

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - [GitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Better Auth](https://www.better-auth.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

## 📞 Support

- 📧 Email: your.email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/your-project/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/your-project/discussions)

## 🗺️ Roadmap

- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3
- [ ] Mobile app
- [ ] API v2

---

**Built with ❤️ using Next.js**
