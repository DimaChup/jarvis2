# Architecture — HeroBot Dashboard

> Last updated: 2026-03-03

## Project Structure

```
CW Ai for Robotics/
├── CLAUDE.md                    # LLM instructions (this project)
├── ASSIGNMENT_BRIEF.md          # Full extracted brief with checklists
├── ARCHITECTURE.md              # This file — master index
├── PRODUCT_VISION.md            # Dream-first vision
├── APPROACHES.md                # Design/tech decisions
├── NICE_TO_HAVE.md              # Feature backlog with scoring
├── PROMPTS.md                   # Reusable prompts
├── brain-dump.md                # Append-only user ideas
├── docs/                        # Module blueprints
│   ├── dashboard.md             # Dashboard app blueprint
│   └── overview-page.md         # Overview page blueprint
├── data/
│   └── insights.md              # Valuable explanations log
├── .claude/rules/               # Scoped LLM rules
│   ├── design.md                # Always-load design philosophy
│   └── ui.md                    # Frontend conventions
│
├── dashboard/                   # React web app
│   ├── package.json             # Dependencies
│   ├── vite.config.js           # Vite config
│   ├── tailwind.config.js       # Tailwind config
│   ├── postcss.config.js        # PostCSS config
│   ├── index.html               # Entry HTML (loads Inter font)
│   └── src/
│       ├── main.jsx             # React entry point
│       ├── index.css            # Tailwind imports + scrollbar styles
│       ├── App.jsx              # App shell: sidebar + page routing
│       └── components/
│           ├── Sidebar.jsx      # Navigation sidebar (~110 lines)
│           └── Overview.jsx     # Overview page — 7 sections (~320 lines)
│
├── dungeon_images_colour80.zip  # Image dataset (8,023 images, 80x80 RGB, 5 species)
├── dungeon_sensorstats.csv      # Sensor/stats dataset (10,000 records)
└── SEMTM0016_2526_assignment (1).pdf  # Original assignment PDF
```

## Dashboard App — Component Tree

```
App.jsx
├── Sidebar
│   ├── Logo (HeroBot + Swords icon)
│   ├── Main Nav: Overview, Marking Guide, Submissions
│   ├── Task Nav: Supervised (blue), Unsupervised (violet), RL (emerald)
│   └── Progress bar (0/3 tasks)
└── Main Content
    ├── Overview (active)
    │   ├── HeroSection — dark gradient banner
    │   ├── QuickStats — 4 stat cards (tasks, approaches, algos, weight)
    │   ├── MarkDistribution — animated bars + insight callout
    │   ├── Deliverables — PDF + ZIP cards with checklists
    │   ├── ThreeApproaches — 3 color-coded approach cards
    │   ├── ReportStructure — 4-step timeline per task
    │   └── CriticalRules — red/amber warning callouts
    └── [Other pages] — "Coming soon" placeholder
```

## Data Flow

- No backend, no database — purely client-side React app
- Assignment data hardcoded in component props/constants
- State: `activePage` (string) managed in App.jsx via useState
- Navigation: Sidebar calls `onNavigate(pageId)`, App renders matching page

## Pages (current / planned)

| Page ID | Status | Component |
|---------|--------|-----------|
| `overview` | Built | `Overview.jsx` |
| `marking` | Placeholder | — |
| `submissions` | Placeholder | — |
| `supervised` | Placeholder | — |
| `unsupervised` | Placeholder | — |
| `reinforcement` | Placeholder | — |
