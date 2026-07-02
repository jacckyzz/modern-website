# 🎨 Modern Website - Visual & File Guide

## Project Overview Map

```
modern-website/
│
├── 📄 Configuration Files
│   ├── next.config.ts           ← Next.js configuration
│   ├── tailwind.config.ts       ← Tailwind CSS theming
│   ├── tsconfig.json            ← TypeScript settings
│   ├── eslint.config.mjs        ← ESLint rules
│   ├── postcss.config.mjs       ← PostCSS plugins
│   ├── package.json             ← Dependencies & scripts
│   └── .env.example             ← Environment template
│
├── 📚 Documentation
│   ├── README.md                ← Complete guide
│   ├── SETUP_GUIDE.md           ← Quick reference
│   ├── COMPLETION_SUMMARY.md    ← Project status
│   ├── FEATURES_CHECKLIST.md    ← Feature list
│   └── this file                ← Visual guide
│
├── 🎯 Source Code (src/)
│   │
│   ├── 📄 app/                  ← Pages & routing
│   │   ├── layout.tsx           ← Root layout (Header + Footer)
│   │   ├── page.tsx             ← Homepage
│   │   ├── globals.css          ← Global styles
│   │   ├── privacy/
│   │   │   └── page.tsx         ← Privacy Policy
│   │   └── terms/
│   │       └── page.tsx         ← Terms of Service
│   │
│   ├── 🧩 components/           ← Reusable components
│   │   ├── layout/
│   │   │   ├── Header.tsx       ← Fixed navigation bar
│   │   │   └── Footer.tsx       ← Footer with links
│   │   └── ui/                  ← UI component library
│   │       ├── Button.tsx       ← Button (4 variants)
│   │       ├── Card.tsx         ← Card with subcomponents
│   │       ├── Badge.tsx        ← Badge/Tag component
│   │       └── NavLink.tsx      ← Navigation link
│   │
│   ├── 🎣 hooks/                ← Custom React hooks
│   │   ├── useLocalStorage.ts   ← Browser storage hook
│   │   └── useMediaQuery.ts     ← Responsive design hook
│   │
│   ├── 🌐 services/             ← API & services
│   │   └── api.ts               ← Axios client with interceptors
│   │
│   ├── 💾 store/                ← State management
│   │   └── index.ts             ← Zustand stores
│   │
│   ├── 📝 types/                ← TypeScript definitions
│   │   └── index.ts             ← Interfaces & types
│   │
│   └── 🛠️ utils/                ← Utilities & helpers
│       ├── cn.ts                ← Class name utility
│       └── constants.ts         ← App constants
│
├── 📁 public/                   ← Static assets
│   └── images/                  ← Image files
│
└── 📦 node_modules/             ← Dependencies (gitignored)
```

---

## Component Hierarchy

```
Layout
├── Header
│   └── Navigation
│       └── NavLink × N
├── Main Content
│   └── Page Routes
│       ├── HomePage
│       │   ├── HeroSection
│       │   │   └── Button × 2
│       │   ├── FeaturesSection
│       │   │   └── FeatureCard × 7
│       │   │       ├── Card
│       │   │       ├── Badge
│       │   │       └── Icon
│       │   ├── StatsSection
│       │   │   └── StatCard × 3
│       │   ├── TestimonialsSection
│       │   │   └── Card × 3
│       │   └── CTASection
│       │       └── Button × 2
│       ├── PrivacyPage
│       └── TermsPage
└── Footer
    ├── Links × 3 columns
    ├── Social Icons × 3
    └── Copyright
```

---

## Data Flow

```
┌─────────────────────────────────────────────────────┐
│                   Next.js App                        │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │          Server Components (Page)             │   │
│  │  - Layout.tsx (metadata, structure)          │   │
│  │  - Page.tsx (static content)                 │   │
│  └──────────────────────────────────────────────┘   │
│                      ↓                               │
│  ┌──────────────────────────────────────────────┐   │
│  │       Client Components ('use client')        │   │
│  │  - Header (interactive menu)                 │   │
│  │  - Buttons (onClick handlers)                │   │
│  │  - Footer (hover effects)                    │   │
│  └──────────────────────────────────────────────┘   │
│         ↓              ↓              ↓              │
│    ┌─────────┐  ┌────────────┐  ┌──────────────┐   │
│    │  Hooks  │  │   Store    │  │ API Service  │   │
│    │---------|  |------------|  |--------------|   │
│    │ - useLS │  │ UIStore    │  │ axios client │   │
│    │ - useMQ │  │ - sidebar  │  │ - GET/POST   │   │
│    └─────────┘  │ - theme    │  └──────────────┘   │
│                 └────────────┘                      │
└─────────────────────────────────────────────────────┘
```

---

## File Size & Dependencies

### Core Dependencies
- **next** (16.1.6) - React framework
- **react** (19.2.3) - UI library
- **react-dom** (19.2.3) - DOM rendering
- **axios** (1.13.4) - HTTP client
- **zustand** (5.0.11) - State management
- **tailwindcss** (4) - Styling
- **typescript** (5) - Type checking

### Dev Dependencies
- **eslint** (9) - Linting
- **prettier** (3.8.1) - Formatting
- **@headlessui/react** - Headless UI
- **@tailwindcss/forms** - Form styling

---

## Color Palette

### Primary Colors
```css
Primary Blue:     #3b82f6
Primary Blue Hover: #1d4ed8
Dark Gray:        #111827
Light Gray:       #f3f4f6
```

### Component Colors
```
Buttons:
- Primary:   Blue on white
- Secondary: Light gray on white
- Outline:   Blue border with white bg
- Ghost:     Blue text only

Badges:
- Success:   Green background
- Warning:   Yellow background
- Danger:    Red background
- Info:      Cyan background
```

---

## Responsive Breakpoints

```
Mobile:    < 640px   (default)
Tablet:    640px+    (md breakpoint)
Desktop:   1024px+   (lg breakpoint)
Large:     1280px+   (xl breakpoint)
XL:        1536px+   (2xl breakpoint)
```

## Navigation Menu States

### Desktop View (md+)
```
Logo | Home Features About Contact | Sign In  Get Started
```

### Mobile View (< md)
```
Logo                                       ☰ (menu icon)
┌─────────────────────────────┐
│ Home                         │
│ Features                     │
│ About                        │
│ Contact                      │
│ ─────────────────────────── │
│ [Sign In Button]            │
│ [Get Started Button]        │
└─────────────────────────────┘
```

---

## Page Layout Structure

### Homepage
```
┌─────────────────────────────────────────────┐
│  HERO SECTION                               │
│  ┌───────────────────────────────────────┐  │
│  │ Badge: ✨ Welcome to Modern           │  │
│  │ H1: Build Modern Web Applications     │  │
│  │ Description: [text]                   │  │
│  │ [Get Started] [Documentation]         │  │
│  └───────────────────────────────────────┘  │
├─────────────────────────────────────────────┤
│  FEATURES SECTION                           │
│  ┌──────────┬──────────┬──────────┐         │
│  │ Feature1 │ Feature2 │ Feature3 │         │
│  ├──────────┼──────────┼──────────┤         │
│  │ Feature4 │ Feature5 │ Feature6 │         │
│  ├──────────┴──────────┴──────────┤         │
│  │ Feature7                       │         │
│  └────────────────────────────────┘         │
├─────────────────────────────────────────────┤
│  STATS SECTION                              │
│  100%      < 100ms     A+                   │
│  Type      Load Time   Lighthouse           │
├─────────────────────────────────────────────┤
│  TESTIMONIALS SECTION                       │
│  ┌──────────┬──────────┬──────────┐         │
│  │ Quote 1  │ Quote 2  │ Quote 3  │         │
│  └──────────┴──────────┴──────────┘         │
├─────────────────────────────────────────────┤
│  CTA SECTION                                │
│  Ready to Build Something Amazing?          │
│  [Start Free] [Schedule Demo]               │
└─────────────────────────────────────────────┘
```

---

## Component Props & Variants

### Button Component
```tsx
// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button> // default
<Button size="lg">Large</Button>

// States
<Button isLoading>Loading</Button>
<Button disabled>Disabled</Button>
<Button fullWidth>Full Width</Button>
```

### Card Component
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Badge Component
```tsx
<Badge variant="success">Success</Badge>
<Badge size="sm">Small</Badge>
<Badge removable onRemove={handle}>Remove me</Badge>
```

---

## State Management Flow

```
┌─────────────────────┐
│   UIStore (Zustand) │
├─────────────────────┤
│ sidebarOpen: bool   │
│ toggleSidebar()     │
│ setSidebarOpen()    │
│ theme: 'light' | d' │
│ setTheme()          │
└─────────────────────┘
       ↓
Use in component:
```tsx
const { sidebarOpen, toggleSidebar } = useUIStore();
```
```

---

## API Call Pattern

```
Component
    ↓
useEffect / onClick
    ↓
Import from services/api
    ↓
get<User[]>('/endpoint')
    ↓
Request Interceptor (add auth)
    ↓
Axios (HTTP request)
    ↓
Response Interceptor (handle errors)
    ↓
Return data with types
```

---

## TypeScript Type Flow

```
Page Component
    ↓
Import types from @/types
    ↓
Define props interface
    ↓
Use in component function
    ↓
Type-safe props
    ↓
TypeScript checking
    ↓
Compile to JavaScript
```

---

## Deployment Architecture

```
┌──────────────────────────────────┐
│  Source Code (GitHub)            │
└─────────────┬──────────────────┘
              │ Push
              ↓
┌──────────────────────────────────┐
│  Vercel / Hosting                │
├──────────────────────────────────┤
│  npm run build                   │
│  npm run start                   │
│  Serve on domain                 │
└─────────────┬──────────────────┘
              ↓
        Live Website
```

---

## Development Workflow

```
1. Start Dev Server
   npm run dev

2. Make Changes
   Edit src files

3. Hot Reload
   Changes apply instantly

4. Check Quality
   npm run lint
   npm run format

5. Build & Deploy
   npm run build
   npm start (or deploy to Vercel)
```

---

## Testing Checklist

- [ ] All pages load without errors
- [ ] Mobile menu opens/closes
- [ ] Buttons click and respond
- [ ] Links navigate correctly
- [ ] Responsive on mobile (< 640px)
- [ ] Responsive on tablet (640-1024px)
- [ ] Responsive on desktop (> 1024px)
- [ ] All forms working
- [ ] API calls working
- [ ] localStorage functions
- [ ] TypeScript compile with no errors
- [ ] ESLint checks pass
- [ ] Build completes successfully

---

## Key Features Visual Map

```
┌─────────────────────────────────────┐
│       MODERN WEBSITE                │
├─────────────────────────────────────┤
│                                     │
│  ✅ Responsive Design              │
│  ✅ Type Safe (TypeScript)         │
│  ✅ Accessible (WCAG)              │
│  ✅ Fast (Optimized)               │
│  ✅ Beautiful UI                   │
│  ✅ Well Documented                │
│  ✅ Production Ready                │
│  ✅ Easy to Extend                 │
│                                     │
└─────────────────────────────────────┘
```

---

## Quick Reference Commands

```bash
# Development
npm run dev              → Start dev server

# Production
npm run build            → Create optimized build
npm run start            → Run production server

# Quality
npm run lint             → Check code
npm run lint:fix         → Fix code
npm run format           → Format code
```

---

**Happy Building! 🚀**

*This visual guide helps you understand the project structure and component relationships.*
