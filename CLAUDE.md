# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an SRI (Sexual Repression Index) Calculator web application built with Next.js 15, React 19, and TypeScript. The application provides psychological assessment tools for sexual health evaluation based on validated psychometric scales.

The application is a landing page presenting two assessment versions:
- **Quick Assessment**: 8-15 minutes, 33-42 questions
- **Complete Assessment**: 25-40 minutes, 58-126 questions

Assessment dimensions include:
- SIS/SES dual control model (sexual excitation/inhibition)
- Mosher Sexual Guilt Scale
- KISS-9 scale (sexual exposure assessment)
- SOS sexual perception survey
- BSAS sexual attitude scale (complete version only)

## Tech Stack

- **Framework**: Next.js 15.2.4 (App Router with RSC)
- **React**: Version 19
- **TypeScript**: Version 5
- **Styling**: Tailwind CSS 4.1.9 with PostCSS
- **UI Components**: shadcn/ui (New York style) with Radix UI primitives
- **Package Manager**: pnpm
- **Analytics**: Vercel Analytics

## Development Commands

```bash
# Install dependencies
pnpm install

# Start development server (runs on http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

## Architecture

### Directory Structure

```
app/                    # Next.js App Router
├── layout.tsx         # Root layout with fonts and analytics
├── page.tsx           # Home page (main entry point)
└── globals.css        # Tailwind configuration and CSS variables

components/            # React components
├── ui/               # shadcn/ui components (60+ reusable primitives)
├── header.tsx        # Site header/navigation
├── hero.tsx          # Hero section with alert banner and CTA
├── features.tsx      # Four assessment dimension cards
├── versions.tsx      # Quick vs Complete assessment comparison
├── foundation.tsx    # Scientific foundation section
└── footer.tsx        # Site footer

lib/
└── utils.ts          # cn() utility for className merging

hooks/                # Custom React hooks
├── use-toast.ts      # Toast notifications
└── use-mobile.ts     # Mobile detection
```

### Component Architecture

The main page (`app/page.tsx`) is composed of section components rendered in sequence:
1. `<Header />` - Navigation
2. `<Hero />` - Main title, alert banner, CTAs, and stats
3. `<Features />` - Four assessment dimension cards
4. `<Versions />` - Quick vs Complete version comparison
5. `<Foundation />` - Scientific foundation details
6. `<Footer />` - Site footer

All main section components are client components (`"use client"`) for interactivity.

### Styling System

- **Tailwind CSS v4** with inline `@theme` configuration in `globals.css`
- **Design tokens**: CSS custom properties using oklch color space
- **Color scheme**: Blue primary (#2563eb), with gray and purple accents
- **Theme support**: Light and dark mode via CSS variables (`.dark` class)
- **Component styling**: shadcn/ui New York style with customizable variants
- **Utility function**: `cn()` from `lib/utils.ts` for conditional className merging

### Path Aliases

TypeScript and Next.js are configured with path aliases (tsconfig.json):
```typescript
"@/*": ["./*"]  // e.g., @/components/hero
```

shadcn/ui component aliases (components.json):
```json
{
  "components": "@/components",
  "utils": "@/lib/utils",
  "ui": "@/components/ui",
  "lib": "@/lib",
  "hooks": "@/hooks"
}
```

## UI Component System

This project uses shadcn/ui components (New York style) built on Radix UI primitives. To add new shadcn components, the project is configured with:
- Style: `new-york`
- Base color: `neutral`
- Icon library: `lucide-react`
- CSS variables: enabled

The `components/ui/` directory contains 60+ pre-configured components including forms, dialogs, dropdowns, charts, and more.

## Configuration Notes

### Next.js Config (`next.config.mjs`)

Build validation is disabled to speed up development:
```javascript
eslint: { ignoreDuringBuilds: true }
typescript: { ignoreBuildErrors: true }
images: { unoptimized: true }
```

**Important**: When preparing for production deployment, consider enabling these checks.

### TypeScript

- Strict mode enabled
- Target: ES6
- Module resolution: bundler
- JSX: preserve (handled by Next.js)

### Styling

- Tailwind uses PostCSS with `@tailwindcss/postcss`
- CSS variables follow oklch color space for better perceptual uniformity
- Custom animations via `tw-animate-css` package
- Global styles use `@layer base` for consistent base element styling

## Content Localization

All user-facing content is in Chinese (Simplified). The application serves a Chinese-speaking audience with culturally appropriate content about sexual health assessment.

## Form Validation

The project includes react-hook-form with zod resolvers for form handling and validation, though forms are not yet implemented in the current landing page.
