# Approaches & Decisions

> Design patterns, methodology, and technical decisions with rationale.

---

## Design Philosophy

### Progressive Disclosure
Information architecture follows the inverted pyramid: big picture first, details on demand. The overview page shows everything at a glance. Sidebar tabs expand into dedicated deep-dive pages. This matches how human attention works — orient first, then focus.

### Psychological Attention Principles
- **Visual hierarchy**: Size, colour, weight guide the eye to what matters most
- **Gestalt grouping**: Related items are proximate, similar in style
- **Miller's Law**: Groups stay under 7 items (we have 5 criteria, 3 approaches, 4 report steps)
- **Serial position effect**: Most important info at top and bottom of sections
- **Cognitive load theory**: Never show everything at once — chunk and layer

### Colour Coding System
Consistent throughout the app:
- **Blue** (`blue-500`): Supervised Learning
- **Violet** (`violet-500`): Unsupervised Learning
- **Emerald** (`emerald-500`): Reinforcement Learning
- **Amber** (`amber-500`): Warnings, important callouts, Task Choice criterion
- **Red** (`red-500`): Critical rules, failure conditions
- **Slate** (`slate-*`): Neutral UI, text hierarchy

### Calm Technology
Information available but not intrusive. No flashing, no aggressive colours, generous whitespace. The dashboard should feel like a well-organised desk, not a cockpit alarm panel.

---

## Technical Decisions

### Why React + Vite + Tailwind
- **React**: Component model maps naturally to the card/section UI. State management is trivial (single `activePage` state for now).
- **Vite**: Instant HMR, zero config. Perfect for a tool like this where fast iteration matters.
- **Tailwind**: Utility-first CSS eliminates context-switching. Every style is co-located with the markup. Great for one-off UI like this.
- **Lucide React**: Clean, consistent icon set. Tree-shakeable (only imports what we use).

### Why No Router Yet
Currently using `useState('overview')` for page switching. This is simpler than react-router for an app with only one real page. Will add react-router when we have 3+ real pages.

### Why No State Management Library
All state is local (`activePage` in App, `animated` in MarkDistribution). No shared state needed yet. Will add Context or Zustand only when pages need to share data (e.g., progress tracking across tasks).

### Why Google Fonts (Inter)
Inter is designed for screens, has excellent readability at small sizes, and has a complete weight range. Loaded via Google Fonts CDN for simplicity.

---

## Coursework Approach Decisions

*(To be filled as we decide on tasks and algorithms)*

### Task 1: Supervised Learning
- **Task:** TBD
- **Algorithms:** TBD
- **Dataset:** TBD
- **Rationale:** TBD

### Task 2: Unsupervised Learning
- **Task:** TBD
- **Algorithms:** TBD
- **Dataset:** TBD
- **Rationale:** TBD

### Task 3: Reinforcement Learning
- **Task:** TBD
- **Algorithms:** TBD
- **Environment:** DungeonMazeWorld
- **Rationale:** TBD
