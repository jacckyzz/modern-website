# Setup & Development Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📦 What You Get

✅ **Modern Tech Stack**
- Next.js 16 with App Router
- React 19 with TypeScript 5
- Tailwind CSS 4
- Zustand for state management

✅ **Pre-built Components**
- Button, Card, Badge, NavLink
- Header with mobile menu
- Footer with social links

✅ **Custom Hooks**
- useLocalStorage - Browser storage with sync
- useMediaQuery - Responsive design detection
- useIsMobile, useIsTablet, useIsDesktop - Convenience hooks

✅ **Services & Utilities**
- Pre-configured API client (axios)
- Type-safe API methods
- Utility functions and constants
- TypeScript type definitions

✅ **Production Ready**
- ESLint & Prettier configured
- Responsive design
- Accessible (WCAG/ARIA)
- Optimized performance

---

## 🛠️ Available Commands

```bash
# Development
npm run dev              # Start dev server on localhost:3000

# Production
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run lint             # Check for linting errors
npm run lint:fix         # Auto-fix linting issues
npm run format           # Format code with Prettier
```

---

## 📁 Project Structure

```
src/
├── app/                 # Pages & routing
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Homepage
│   ├── privacy/        # Privacy page
│   └── terms/          # Terms page
├── components/
│   ├── layout/         # Header, Footer
│   └── ui/             # Button, Card, Badge, NavLink
├── hooks/              # useLocalStorage, useMediaQuery
├── services/           # API client & methods
├── store/              # Zustand stores
├── types/              # TypeScript interfaces
└── utils/              # Utilities & constants
```

---

## 🎨 Using Components

### Button
```tsx
import Button from '@/components/ui/Button';

<Button variant="primary" size="lg">Click Me</Button>
<Button variant="outline">Outline</Button>
<Button isLoading>Loading...</Button>
```

### Card
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

<Card hoverable>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Your content</CardContent>
</Card>
```

### Badge
```tsx
import Badge from '@/components/ui/Badge';

<Badge variant="success">Success</Badge>
<Badge variant="warning" removable>Warning</Badge>
```

---

## 🎣 Using Hooks

### useLocalStorage
```tsx
import { useLocalStorage } from '@/hooks/useLocalStorage';

const [user, setUser] = useLocalStorage('user', null);
```

### useMediaQuery
```tsx
import { useIsMobile, useIsDesktop } from '@/hooks/useMediaQuery';

if (useIsMobile()) return <MobileView />;
if (useIsDesktop()) return <DesktopView />;
```

---

## 🌍 API Integration

```tsx
import { get, post, put } from '@/services/api';

// GET request
const data = await get<User[]>('/users');

// POST request
const newUser = await post<User>('/users', { name: 'John' });

// PUT request
const updated = await put<User>('/users/1', { name: 'Jane' });
```

**Features:**
- Auto-injects auth tokens from localStorage
- Error handling for 401 Unauthorized
- Type-safe with TypeScript
- Configurable base URL via .env.local

---

## 💾 State Management

```tsx
import { useUIStore } from '@/store';

export default function Component() {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  
  return <button onClick={toggleSidebar}>Toggle</button>;
}
```

---

## ⚙️ Configuration

### Environment Variables
Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://api.example.com
```

### Customize Theme
Edit `tailwind.config.ts`:
```ts
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
      }
    }
  }
}
```

---

## 🚀 Deployment

### Vercel (1-Click Deploy)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Deploy!

### Docker
```bash
docker build -t modern-website .
docker run -p 3000:3000 modern-website
```

### Manual Server
```bash
npm run build
npm start
```

---

## 📝 File Organization Best Practices

### Components
```tsx
'use client'; // If interactive

import React from 'react';
import { cn } from '@/utils/cn';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary';
}

const MyComponent = React.forwardRef<HTMLDivElement, Props>(
  ({ variant = 'primary', ...props }, ref) => (
    <div ref={ref} className={cn('base', variant)} {...props} />
  )
);

MyComponent.displayName = 'MyComponent';
export default MyComponent;
```

### Pages
```tsx
export const metadata = {
  title: 'Page Title',
  description: 'Page description'
};

export default function Page() {
  return <div>Content</div>;
}
```

### Custom Hooks
```tsx
import { useState, useEffect } from 'react';

export function useMyHook() {
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Setup
    return () => {
      // Cleanup
    };
  }, []);
  
  return state;
}
```

---

## 🔒 TypeScript Tips

### Type Components
```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}
```

### Type API Responses
```tsx
interface User {
  id: string;
  name: string;
  email: string;
}

const user = await get<User>('/users/1');
```

### Type Hooks
```tsx
interface UseStateReturn<T> {
  data: T;
  loading: boolean;
  error: Error | null;
}
```

---

## ✅ Quality Checklist

Before deploying:
- [ ] `npm run lint` - No errors
- [ ] `npm run build` - Build successful
- [ ] Tested on mobile
- [ ] All links working
- [ ] Images optimized
- [ ] Metadata updated
- [ ] Environment variables configured

---

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
npx kill-port 3000
npm run dev
```

### Build errors
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### TypeScript errors
```bash
npx tsc --noEmit  # Check for type errors
```

### ESLint issues
```bash
npm run lint:fix  # Auto-fix issues
```

---

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

## 🎯 Next Steps

1. **Customize branding** - Update logo, colors, metadata
2. **Add your content** - Edit homepage and pages
3. **Connect API** - Update `NEXT_PUBLIC_API_URL`
4. **Add features** - Create new components/pages
5. **Deploy** - Push to production

---

## 💡 Pro Tips

1. **Use TypeScript** - Catch errors before runtime
2. **Responsive First** - Design mobile-first with Tailwind
3. **Accessible Always** - Add ARIA labels and semantic HTML
4. **Component Reuse** - Build with components, not pages
5. **Keep It DRY** - Extract common logic into hooks/utilities

---

## 🆘 Need Help?

1. Check the full README.md
2. Review component examples in `src/`
3. Check Next.js/React documentation
4. Review code comments in files
5. Check GitHub issues for similar problems

---

**You're all set! Happy coding! 🚀**
