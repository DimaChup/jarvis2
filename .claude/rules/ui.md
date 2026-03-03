---
description: Frontend conventions for dashboard components
globs: dashboard/**
---

# UI Conventions

## Component Structure
- One component per file in `src/components/`
- Sub-sections within a page can be internal functions (no need for separate files until reused)
- Export default at bottom of file

## Styling
- Tailwind utilities only — no custom CSS classes except in index.css
- Card pattern: `bg-white rounded-xl border border-slate-200/80 p-5 hover:shadow-sm transition-shadow`
- Section spacing: `space-y-8` between major sections
- Text hierarchy: `text-lg font-bold` for section headings, `text-sm text-slate-400` for subtitles

## Colour Palette
- Sidebar: `bg-slate-900`, text `slate-400`, active `slate-800`
- Main area: `bg-slate-50`
- Cards: `bg-white`, border `slate-200/80`
- Primary text: `slate-900`, secondary: `slate-600`, tertiary: `slate-400`
- Supervised: `blue-500` / `blue-50` (bg) / `blue-600` (text)
- Unsupervised: `violet-500` / `violet-50` / `violet-600`
- RL: `emerald-500` / `emerald-50` / `emerald-600`

## Icons
- Use Lucide React exclusively
- Size: `w-[18px] h-[18px]` in nav, `w-4 h-4` inline, `w-5 h-5` in card headers

## Animation
- Bars/progress: `transition-all duration-1000 ease-out`
- Hover effects: `transition-shadow` or `transition-colors duration-150`
- Trigger entrance animations via `useState` + `useEffect` with small delay
