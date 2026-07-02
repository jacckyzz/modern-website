# Modern Website

A production-ready, modern, and professional website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS**. This project follows industry-standard best practices and includes everything you need to build scalable web applications.

## 🌟 Features

- ✅ **Next.js App Router** - Modern file-based routing with server/client components
- ✅ **Type Safety** - Full TypeScript support with strict type checking
- ✅ **Responsive Design** - Mobile-first approach with Tailwind CSS
- ✅ **Accessible** - WCAG compliant with ARIA labels and semantic HTML
- ✅ **Component Library** - Pre-built, reusable UI components
- ✅ **State Management** - Zustand for lightweight state management
- ✅ **Custom Hooks** - useLocalStorage, useMediaQuery, and more
- ✅ **API Integration** - Pre-configured axios with interceptors
- ✅ **Code Quality** - ESLint and Prettier configured
- ✅ **Performance Optimized** - Image optimization, lazy loading, code splitting
- ✅ **Production Ready** - Configured for deployment

## 📋 Project Structure

```
modern-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout with Header/Footer
│   │   ├── page.tsx           # Homepage
│   │   ├── globals.css        # Global styles
│   │   ├── privacy/
│   │   │   └── page.tsx       # Privacy Policy
│   │   └── terms/
│   │       └── page.tsx       # Terms of Service
│   ├── components/            # React components
│   │   ├── layout/
│   │   │   ├── Header.tsx     # Navigation header (with mobile menu)
│   │   │   └── Footer.tsx     # Footer with links and socials
│   │   └── ui/                # Reusable UI components
│   │       ├── Button.tsx     # Button component (4 variants)
│   │       ├── Card.tsx       # Card component with subcomponents
│   │       ├── Badge.tsx      # Badge/Tag component
│   │       └── NavLink.tsx    # Navigation link component
│   ├── hooks/                 # Custom React hooks
│   │   ├── useLocalStorage.ts # localStorage hook with sync
│   │   └── useMediaQuery.ts   # Media query hook for responsive design
│   ├── services/              # API services
│   │   └── api.ts            # Axios instance with interceptors
│   ├── store/                 # State management
│   │   └── index.ts          # Zustand stores
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts          # Shared types
│   └── utils/                 # Utility functions
│       ├── cn.ts             # Class name merger (clsx alternative)
│       └── constants.ts      # App constants and config
├── public/                    # Static assets
│   └── images/               # Image files
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── eslint.config.mjs         # ESLint configuration
├── postcss.config.mjs        # PostCSS configuration
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. **Clone or extract the project**
   ```bash
   cd modern-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Create environment variables** (optional)
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` to add your configuration:
   ```env
   NEXT_PUBLIC_API_URL=https://api.example.com
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

```bash
# Development
npm run dev              # Start development server with hot reload

# Production
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint and check for errors
npm run lint:fix         # Fix ESLint issues automatically
npm run format           # Format code with Prettier
```

## 🎨 Component Library

### Button

```tsx
import Button from '@/components/ui/Button';

<Button variant="primary" size="lg">Click Me</Button>
<Button variant="outline" size="md">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button isLoading>Loading...</Button>
```

**Variants:** primary, secondary, outline, ghost  
**Sizes:** sm, md, lg  
**Props:** isLoading, fullWidth, disabled

### Card

```tsx
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';

<Card hoverable>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>Card content goes here</CardContent>
  <CardFooter>Footer content</CardFooter>
</Card>
```

### Badge

```tsx
import Badge from '@/components/ui/Badge';

<Badge variant="primary">New</Badge>
<Badge variant="success" removable onRemove={() => {}}>Success</Badge>
<Badge variant="warning" size="sm">Warning</Badge>
```

**Variants:** primary, secondary, success, warning, danger, info  
**Sizes:** sm, md

### Navigation Link

```tsx
import NavLink from '@/components/ui/NavLink';

<NavLink href="/about" active={isActive}>
  About
</NavLink>
```

## 🎣 Custom Hooks

### useLocalStorage

```tsx
import { useLocalStorage } from '@/hooks/useLocalStorage';

const [name, setName] = useLocalStorage('name', 'John');
```

### useMediaQuery

```tsx
import { useMediaQuery, useIsMobile, useIsDesktop } from '@/hooks/useMediaQuery';

const isMobile = useIsMobile();
const isDesktop = useIsDesktop();
const isSmall = useMediaQuery('(max-width: 640px)');

return isMobile ? <MobileView /> : <DesktopView />;
```

## 🌍 API Integration

The API service is pre-configured in `src/services/api.ts`:

```tsx
import { get, post, put, delete as deleteRequest } from '@/services/api';

// GET request
const data = await get<User>('/users/123');

// POST request with auth token
const response = await post<User>('/users', { name: 'John' });

// PUT request
const updated = await put<User>('/users/123', { name: 'Jane' });

// DELETE request
await deleteRequest('/users/123');
```

**Features:**
- Automatic token injection from localStorage
- Request/response interceptors
- Error handling for 401 Unauthorized
- Type-safe responses with TypeScript

## 💾 State Management

Using **Zustand** for lightweight state management:

```tsx
import { useUIStore } from '@/store';

export default function Component() {
  const { sidebarOpen, toggleSidebar, theme, setTheme } = useUIStore();

  return (
    <button onClick={toggleSidebar}>
      Toggle Sidebar
    </button>
  );
}
```

Extend the store in `src/store/index.ts`:

```tsx
export const useAppStore = create<AppState>((set) => ({
  // Define state and actions
}));
```

## 🎯 Coding Standards

### Component Structure

```tsx
'use client'; // For interactive components

import React from 'react';
import Link from 'next/link';
import { cn } from '@/utils/cn';

interface ComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary';
}

const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('base-class', className)} {...props}>
        {children}
      </div>
    );
  }
);

Component.displayName = 'Component';
export default Component;
```

### File Naming Conventions

- **Components:** PascalCase (Button.tsx, Header.tsx)
- **Utilities:** camelCase (cn.ts, constants.ts)
- **Hooks:** camelCase with 'use' prefix (useLocalStorage.ts)
- **Types:** PascalCase in index.ts

### Import Organization

```tsx
// 1. React/Next imports
import React from 'react';
import Link from 'next/link';

// 2. Third-party imports
import axios from 'axios';

// 3. Local imports
import { cn } from '@/utils/cn';
import Button from '@/components/ui/Button';

// 4. Types
import type { User } from '@/types';
```

## 📱 Responsive Design

Built with **mobile-first** approach using Tailwind CSS breakpoints:

- **sm:** 640px
- **md:** 768px
- **lg:** 1024px
- **xl:** 1280px
- **2xl:** 1536px

```tsx
<div className="text-sm md:text-base lg:text-lg">
  Responsive text size
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Responsive grid
</div>
```

## ♿ Accessibility

All components follow WCAG 2.1 Level AA standards:

- Semantic HTML (`<button>`, `<nav>`, `<main>`, `<footer>`)
- ARIA labels and roles where needed
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader friendly

Example:

```tsx
<button
  onClick={handleClick}
  aria-label="Close menu"
  aria-expanded={isOpen}
>
  Close
</button>
```

## 🔒 TypeScript Configuration

Strict mode enabled for maximum type safety:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

## 🧹 Code Quality

### ESLint

```bash
npm run lint          # Check for errors
npm run lint:fix      # Auto-fix issues
```

### Prettier

```bash
npm run format        # Format all files
```

### TypeScript Compilation

```bash
npx tsc --noEmit      # Type check without emitting
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub/GitLab
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy with one click

### Other Platforms

#### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### Node.js Server

```bash
npm run build
npm start
```

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)

## 🤝 Contributing

1. Create a new branch for your feature
2. Follow the coding standards
3. Test your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For questions or issues, please open an issue on GitHub.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
