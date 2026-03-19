# Just Floral Quotes

Quoting and project management tool for Just Floral Decor wedding florist.

## Quick Links
- **Full requirements:** See `docs/PRD.md`
- **Current status:** See `STATUS.md`

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Supabase (PostgreSQL + Auth)
- Tailwind CSS + shadcn/ui
- Resend (email)
- @react-pdf/renderer (PDF generation)

## Design Approach
- **Internal app**: Clean, functional UI with shadcn/ui components
- **Quote PDFs**: Reference `skills/soft-skill/SKILL.md` for premium client-facing design

## Brand Colors
- Primary: `#8D9B6A` (sage green)
- Secondary: `#D49E8D` (dusty rose)
- Background: `#faf6f2` (warm off-white)
- Accent: `#DED1BD` (warm beige)
- Text: `#4e4b66` (charcoal)

## Fonts
- Body: Lato
- Display (sparingly): Playfair Display

## Development Commands
```bash
npm install          # Install dependencies
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
```

## Key Directories
```
/src/app             - Next.js pages and API routes
/src/components      - React components
/src/lib             - Utilities (supabase, resend, pdf)
/docs                - Documentation
/skills              - Design skill frameworks (for PDF design)
```

## Coding Standards
- TypeScript strict mode
- Prefer server components, use 'use client' only when needed
- Zod for validation
- shadcn/ui component patterns
- Mobile-first responsive design

## Before You Start
1. Read `STATUS.md` to see current progress
2. Pick up the next incomplete task
3. Update `STATUS.md` when you finish
