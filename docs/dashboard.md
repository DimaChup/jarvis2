# Blueprint: Dashboard App

> `dashboard/` — React web app for assignment visualisation

## Tech
React 18.3 + Vite 6 + Tailwind 3.4 + Lucide React 0.460

## File Map

| File | Lines | Purpose |
|------|-------|---------|
| `src/App.jsx` | ~30 | Shell: flex layout, sidebar + main area, page routing via `activePage` state |
| `src/components/Sidebar.jsx` | ~110 | Dark sidebar: logo, main nav (3 items), task nav (3 items), progress bar |
| `src/components/Overview.jsx` | ~320 | Overview page: 7 sections (see overview-page.md) |
| `src/main.jsx` | ~10 | React entry: renders App into #root |
| `src/index.css` | ~25 | Tailwind directives + scrollbar + Inter font |

## State

| State | Location | Type | Purpose |
|-------|----------|------|---------|
| `activePage` | App.jsx | `string` | Which page to render ('overview', 'marking', etc.) |
| `animated` | Overview.jsx (MarkDistribution) | `boolean` | Triggers bar animation on mount |

## Navigation

Sidebar passes `onNavigate` callback to App. Clicking a nav item sets `activePage`. App renders the matching component or a "Coming soon" placeholder.

Page IDs: `overview`, `marking`, `submissions`, `supervised`, `unsupervised`, `reinforcement`

## Dependencies (package.json)
- react, react-dom (18.3)
- lucide-react (0.460)
- vite, @vitejs/plugin-react, tailwindcss, postcss, autoprefixer (dev)
