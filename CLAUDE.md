# HeroBot Dashboard — SEMTM0016 AI for Robotics CW

> Coursework companion app: visualise assignment structure, track progress, guide through 3 ML tasks.

## Behaviour Rules

1. **Finish tasks before switching.** User brain-dumps continuously — queue new ideas, don't abandon current work.
2. **Retry on errors.** If a tool/API call fails, retry before moving on.
3. **Record every message to brain-dump.md.** After responding, ALWAYS append the user's raw message (cleaned up, all ideas preserved) to brain-dump.md. No exceptions.
4. **Post-task documentation checklist (mandatory after EVERY code change):**
   - [ ] Blueprint: update `docs/<module>.md` if you touched that module
   - [ ] ARCHITECTURE.md: update if routes/schema/files changed
   - [ ] brain-dump.md: append user's message
   - [ ] Route ideas to correct doc (module idea -> docs/, feature -> NICE_TO_HAVE.md, vision -> PRODUCT_VISION.md, approach -> APPROACHES.md)
5. **Vision-first development.** Before building, check PRODUCT_VISION.md. Build closest achievable version.
6. **Interpret typos generously.** Preserve ALL ideas even if tangential.
7. **Capture recurring patterns proactively.** Add repeatable requests to PROMPTS.md.
8. **Route ideas to the right file.** Don't just brain-dump — also route to the correct doc.
9. **Continuous improvement capture.** Every improvement idea -> NICE_TO_HAVE.md with impact/effort score.

## Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI framework |
| Vite | 6.x | Build tool / dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| Lucide React | 0.460 | Icon library |

## Key Files

| File | Purpose |
|------|---------|
| `ASSIGNMENT_BRIEF.md` | Full extracted assignment brief with checklists |
| `CHAT_INITIATION.md` | How to start a new chat per module (paste one-liner) |
| `dashboard/` | React web app — assignment visualisation dashboard |
| `dashboard/src/App.jsx` | App shell — sidebar + page routing |
| `dashboard/src/components/Sidebar.jsx` | Navigation sidebar |
| `dashboard/src/components/Overview.jsx` | Main overview page (7 sections) |
| `dungeon_images_colour80.zip` | 8,023 RGB images, 80x80, 5 species |
| `dungeon_sensorstats.csv` | 10,000 entity sensor/stats records |

## Blueprint System

| Doc | When to read |
|-----|-------------|
| `docs/dashboard.md` | Before touching any dashboard component |
| `docs/overview-page.md` | Before editing the Overview page |
| `ARCHITECTURE.md` | Before adding new files or changing structure |
| `PRODUCT_VISION.md` | Before building any new feature |
| `APPROACHES.md` | Before making tech/design decisions |
| `CHAT_INITIATION.md` | When starting a new chat or handing off to a new session |

## Tiered Context Management

- **Tier 0 (always loaded)**: This CLAUDE.md + MEMORY.md (~150 lines total)
- **Tier 1 (on-demand)**: ARCHITECTURE.md + docs/<module>.md — read per task
- **Tier 2 (searchable, never pre-load)**: brain-dump.md, source code, PRODUCT_VISION.md

## Cross-Session Chain

```
CLAUDE.md (always) → knows HOW to work + WHERE things are
MEMORY.md (always) → knows gotchas + confirmed patterns
CHAT_INITIATION.md (user pastes) → knows WHAT to work on
docs/<module>.md (on-demand) → knows the MODULE details
```

## Project Config

- **Dev server:** http://localhost:5173 (Vite)
- **Project root:** `c:\Users\Bristol\Desktop\AI for Robotics\CW Ai for Robotics\`
- **Dashboard app:** `dashboard/`
- **Hooks:** PreCompact (backup state) + PostToolUse (blueprint reminders) in `.claude/hooks/`

## User Context

Ukrainian robotics student at University of Bristol. Writes with heavy typos — interpret generously, preserve all ideas. Priority: finish uni + career helping Ukraine.
