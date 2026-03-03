# Product Vision — HeroBot Dashboard

> Dream-first: ideal with zero constraints, then closest achievable path.

## What This Is

A coursework companion app for SEMTM0016 that helps visualise, plan, track, and execute the HeroBot MazeDungeon assignment. Not just a dashboard — a guided workflow that turns a complex 3-task ML coursework into a clear, manageable journey.

---

## The Ideal (Zero Constraints)

### Overview Hub
- Interactive assignment map: zoom from bird's-eye (3 tasks) down to individual checklist items
- Live progress tracking with completion percentages per task and per criterion
- Mark estimator: based on what's done, project likely grade range

### Per-Task Workspaces
- Each task (supervised, unsupervised, RL) has its own workspace page
- Shows: task definition, chosen algorithms, datasets, code status, evaluation status
- Embedded Jupyter-like code cells or links to notebooks
- Side-by-side algorithm comparison view with live metrics

### Marking Guide
- Interactive rubric: click each criterion to see what top/mid/low marks look like
- Self-assessment checkboxes that map to actual rubric points
- "Am I ready?" score estimator per criterion

### Dataset Explorer
- Image gallery browser for dungeon_images (filter by species, zoom, random sample)
- CSV data table viewer for dungeon_sensorstats with sorting, filtering, basic stats
- Quick EDA visualisations (distributions, correlations, class balance)

### Report Builder
- Template generator: outputs Jupyter notebook skeleton with all required sections
- Figure captioning helper
- Per-section word/content tracker

### Smart Reminders
- Highlights: "You haven't justified hyperparameter choices for Task 2 yet"
- Warns when common pitfalls are being triggered (missing baseline, no comparison)

---

## Current State (Achievable Now)

| Feature | Status | Notes |
|---------|--------|-------|
| Overview page with full brief visualisation | Done | 7 sections, animated bars, cards |
| Sidebar navigation with task tabs | Done | Ready for page expansion |
| Progress tracker (0/3) | Done | Visual only, not yet data-driven |
| Marking Guide page | Planned | Detailed rubric with top/mid/low examples |
| Submission checklist page | Planned | Interactive checkboxes |
| Per-task workspace pages | Planned | Task definition + algorithm slots |
| Dataset explorer | Future | Would need data loading logic |
| Report template generator | Future | Jupyter notebook generation |
| Mark estimator | Future | Would need rubric scoring logic |

## Next Steps (Priority Order)

1. Build Marking Guide page (detailed interactive rubric)
2. Build per-task pages with algorithm selection and progress tracking
3. Make progress tracker data-driven (counts completed checklist items)
4. Add submission checklist page
