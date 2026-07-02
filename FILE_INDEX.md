# Portfolio File Index & Quick Reference

## 📑 Quick Navigation

### 🏠 Pages & Routes

#### User-Facing Pages
| Page | File | Purpose |
|------|------|---------|
| Homepage | `src/app/page.tsx` | Hero, skills, featured projects |
| About | `src/app/about/page.tsx` | Biography, education, experience |
| Projects | `src/app/projects/page.tsx` | Detailed IoT projects showcase |
| Privacy | `src/app/privacy/page.tsx` | Privacy policy (legal) |
| Terms | `src/app/terms/page.tsx` | Terms of service (legal) |

#### Configuration & Layout
| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout, Header/Footer, metadata |
| `src/app/globals.css` | Global styles and CSS variables |

---

### 🧩 Components

#### Layout Components
| Component | File | Purpose |
|-----------|------|---------|
| Header | `src/components/layout/Header.tsx` | Navigation bar with mobile menu |
| Footer | `src/components/layout/Footer.tsx` | Footer with social links |

#### UI Components
| Component | File | Purpose |
|-----------|------|---------|
| Button | `src/components/ui/Button.tsx` | Reusable button (4 variants) |
| Card | `src/components/ui/Card.tsx` | Card with subcomponents |
| Badge | `src/components/ui/Badge.tsx` | Badge tags (6 variants) |
| NavLink | `src/components/ui/NavLink.tsx` | Navigation links |

#### Custom Components (Homepage)
| Component | File | Purpose |
|-----------|------|---------|
| SkillCard | `src/app/page.tsx` | Skill category display |
| ProjectCard | `src/app/page.tsx` | Project showcase |

#### Custom Components (Projects Page)
| Component | File | Purpose |
|-----------|------|---------|
| ProjectDetailCard | `src/app/projects/page.tsx` | Expandable project details |

---

### 🎣 Hooks & Services

| File | Purpose |
|------|---------|
| `src/hooks/useLocalStorage.ts` | localStorage with SSR safety |
| `src/hooks/useMediaQuery.ts` | Media query detection + utilities |
| `src/services/api.ts` | Axios client with interceptors |
| `src/store/index.ts` | Zustand state management |

---

### 🛠️ Utilities & Config

| File | Purpose |
|------|---------|
| `src/utils/cn.ts` | Classname utility function |
| `src/utils/constants.ts` | App constants (navigation, links) |
| `src/types/index.ts` | TypeScript type definitions |

---

### 📚 Documentation Files

#### Getting Started
| File | Purpose | Read When |
|------|---------|-----------|
| `WELCOME.md` | Quick start & overview | ⭐ START HERE |
| `PORTFOLIO_README.md` | Comprehensive portfolio guide | First time reading portfolio docs |
| `PORTFOLIO_CUSTOMIZATION.md` | Customization details | Want to modify portfolio |

#### Reference & Development
| File | Purpose |
|------|---------|
| `README.md` | Main portfolio documentation |
| `README_TEMPLATE.md` | Original template documentation |
| `SETUP_GUIDE.md` | Quick setup reference |
| `FEATURES_CHECKLIST.md` | Complete feature inventory |
| `COMPLETION_SUMMARY.md` | Project completion details |
| `VERIFICATION_REPORT.md` | Final quality assurance report |

#### This File
| File | Purpose |
|------|---------|
| `FILE_INDEX.md` | File navigation guide (you are here) |

---

### ⚙️ Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | NPM dependencies and scripts |
| `tsconfig.json` | TypeScript configuration (strict mode) |
| `tailwind.config.ts` | Tailwind CSS theme and plugins |
| `next.config.ts` | Next.js app configuration |
| `eslint.config.mjs` | ESLint rules configuration |
| `postcss.config.mjs` | PostCSS plugins configuration |
| `.env.example` | Environment variables template |

---

### 📁 Directory Structure

```
modern-website/
├── src/
│   ├── app/
│   │   ├── page.tsx ..................... Homepage (CUSTOM)
│   │   ├── layout.tsx ................... Root layout (UPDATED)
│   │   ├── globals.css .................. Global styles
│   │   ├── about/
│   │   │   └── page.tsx ................ About page (CUSTOM)
│   │   ├── projects/
│   │   │   └── page.tsx ................ Projects page (CUSTOM)
│   │   ├── privacy/
│   │   │   └── page.tsx ................ Privacy policy
│   │   └── terms/
│   │       └── page.tsx ................ Terms of service
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx .............. Navigation header
│   │   │   └── Footer.tsx .............. Footer (UPDATED)
│   │   └── ui/
│   │       ├── Button.tsx .............. Button component
│   │       ├── Card.tsx ................ Card component
│   │       ├── Badge.tsx ............... Badge component
│   │       └── NavLink.tsx ............. NavLink component
│   │
│   ├── hooks/
│   │   ├── useLocalStorage.ts .......... Storage hook
│   │   └── useMediaQuery.ts ............ Media query hook
│   │
│   ├── services/
│   │   └── api.ts ....................... API client
│   │
│   ├── store/
│   │   └── index.ts ..................... State management
│   │
│   ├── types/
│   │   └── index.ts ..................... Type definitions
│   │
│   └── utils/
│       ├── cn.ts ........................ Classname utility
│       └── constants.ts ................. Constants (UPDATED)
│
├── public/
│   └── images/
│
├── Configuration Files
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.ts
│   ├── eslint.config.mjs
│   ├── postcss.config.mjs
│   └── .env.example
│
└── Documentation Files
    ├── FILE_INDEX.md (YOU ARE HERE)
    ├── WELCOME.md
    ├── README.md
    ├── PORTFOLIO_README.md
    ├── PORTFOLIO_CUSTOMIZATION.md
    ├── README_TEMPLATE.md
    ├── SETUP_GUIDE.md
    ├── FEATURES_CHECKLIST.md
    ├── COMPLETION_SUMMARY.md
    └── VERIFICATION_REPORT.md
```

---

## 🎯 Content Mapping

### Homepage Content (`src/app/page.tsx`)
- Hero section with introduction
- Statistics section (projects, skills, experience)
- Featured projects (2 projects)
- Skills grid (6 categories)
- Experience highlights
- Personal interests
- Call-to-action

### About Page (`src/app/about/page.tsx`)
- Personal introduction
- Education details
- Professional experience
- Notable projects
- Personal interests
- Philosophy & approach
- Collaboration CTA

### Projects Page (`src/app/projects/page.tsx`)
- Project overview
- 4 Featured projects with expandable details
- Technologies overview
- Development methodology
- Collaboration CTA

### Navigation & Footer
- Navigation items (Home, About, Projects, Skills, Contact)
- Social media links (LinkedIn, GitHub, Email)
- Footer company info
- Footer links structure

---

## 📊 Key Information Locations

### Contact Information
**Location:** `src/components/layout/Footer.tsx` (lines 65-85)
```typescript
// Update these:
LinkedIn: https://www.linkedin.com/in/sampada-agutale
GitHub: https://github.com/sampada-agutale
Email: mailto:sampada.agutale@example.com
```

### Navigation Items
**Location:** `src/utils/constants.ts`
```typescript
export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
```

### Portfolio Title & Description
**Location:** `src/app/layout.tsx`
```typescript
metadata = {
  title: "Sampada Agutale | IoT Engineer & Innovator",
  description: "Aspiring IoT engineer..."
}
```

### App Name & Constants
**Location:** `src/utils/constants.ts`
```typescript
export const APP_NAME = 'Sampada Agutale';
export const APP_DESCRIPTION = 'Aspiring IoT Engineer | Smart Systems & IoT Solutions';
```

---

## 🔄 Common Tasks & Where to Do Them

### Update Contact Information
1. **Email:** `src/components/layout/Footer.tsx` line 71
2. **LinkedIn:** `src/components/layout/Footer.tsx` line 65
3. **GitHub:** `src/components/layout/Footer.tsx` line 78

### Add a New Project
1. Edit: `src/app/projects/page.tsx` (add to `projects` array)
2. Or: Update homepage projects in `src/app/page.tsx`

### Change Skills
1. Edit: `src/app/page.tsx` (SkillCard components)
2. Or: Add to `src/utils/constants.ts` if preferred

### Update About Information
1. Edit: `src/app/about/page.tsx`
2. Update education, experience, interests as needed

### Change Theme Colors
1. Edit: `tailwind.config.ts`
2. Modify the theme colors section

### Update Navigation
1. Edit: `src/utils/constants.ts` (NAVIGATION_ITEMS array)
2. Add/remove items as needed

### Modify Footer Links
1. Edit: `src/utils/constants.ts` (FOOTER_LINKS structure)
2. Or: Edit `src/components/layout/Footer.tsx` directly

---

## 🚀 Development Workflow

### Start Development
```bash
cd c:\Users\Asus\Desktop\Projects\modern-website
npm run dev
# Open http://localhost:3000
```

### Build for Production
```bash
npm run build
npm run start
```

### Check for Errors
```bash
npm run lint              # ESLint check
npx tsc --noEmit        # TypeScript check
npm run build            # Full build check
```

### Format Code
```bash
npm run format           # Prettier formatting
npm run lint:fix        # ESLint auto-fix
```

---

## 📱 Testing Your Changes

### Test Locally
1. Make changes to any file
2. Save the file (hot reload happens automatically)
3. Check [http://localhost:3000](http://localhost:3000)
4. Test responsive design (F12 → Device toolbar)

### Before Deploying
1. Run full build: `npm run build`
2. Check for errors: `npm run lint`
3. Check types: `npx tsc --noEmit`
4. Test on mobile: Use device toolbar in DevTools

---

## 📖 Documentation Reading Order

### For First-Time Users
1. **WELCOME.md** - Overview and getting started
2. **PORTFOLIO_README.md** - Full portfolio guide
3. **VERIFICATION_REPORT.md** - Quality assurance

### For Developers
1. **SETUP_GUIDE.md** - Quick setup reference
2. **FEATURES_CHECKLIST.md** - Complete feature list
3. **PORTFOLIO_CUSTOMIZATION.md** - How to customize

### For Reference
1. **README_TEMPLATE.md** - Original template docs
2. **COMPLETION_SUMMARY.md** - What was completed
3. **FILE_INDEX.md** - File navigation (this document)

---

## ✨ What Makes This Portfolio Special

### Content
✅ 4 detailed IoT projects  
✅ 6 skill categories with 25+ skills  
✅ Comprehensive education details  
✅ Real internship experience  
✅ Personal touch (interests, philosophy)  

### Design
✅ Professional appearance  
✅ Fully responsive  
✅ Mobile-first approach  
✅ Modern color scheme  
✅ Clear visual hierarchy  

### Technical
✅ 100% TypeScript  
✅ Zero errors  
✅ SEO optimized  
✅ Accessible (WCAG)  
✅ Performance optimized  

### Documentation
✅ Comprehensive guides  
✅ Code examples  
✅ Customization points  
✅ Deployment instructions  
✅ Troubleshooting help  

---

## 🎓 Learning Path

### Beginner
- Read WELCOME.md
- Review homepage structure
- Understand component usage

### Intermediate
- Review page components
- Understand TypeScript patterns
- Learn Tailwind CSS customization

### Advanced
- Extend hooks functionality
- Add new pages
- Integrate backend APIs
- Deploy to production

---

## 🆘 Quick Help

### Build Fails?
```bash
rm -rf node_modules
npm install
npm run build
```

### Port Already in Use?
```bash
npm run dev -- -p 3001
```

### TypeScript Errors?
```bash
npx tsc --noEmit
# Check reported files for issues
```

### Need to Update Social Links?
```
Location: src/components/layout/Footer.tsx
Search for: href="https://www.linkedin.com"
Update the URLs
```

---

## 📞 Quick Links

**Your Contact Info:**
- Email: sampada.agutale@example.com
- LinkedIn: https://www.linkedin.com/in/sampada-agutale
- GitHub: https://github.com/sampada-agutale

**Deployment:**
- Vercel: https://vercel.com
- GitHub: https://github.com

**Resources:**
- Next.js: https://nextjs.org
- React: https://react.dev
- Tailwind: https://tailwindcss.com

---

## ✅ You're All Set!

This index provides a complete map of your portfolio structure. Use this as a reference when:
- Updating content
- Finding specific files
- Customizing the portfolio
- Understanding the structure
- Onboarding others

**Happy developing!** 🚀

---

**Last Updated:** January 2025  
**Status:** ✅ Production Ready  
**Version:** 1.0
