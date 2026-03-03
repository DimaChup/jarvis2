# Raw Brain Dump

Append-only. New stuff at bottom.

---

## Session 1 — 2026-03-03

### Message 1: Read assignment PDF
User shared `SEMTM0016_2526_assignment (1).pdf`. Requested: read it carefully and extract everything into an organised .md file. Created `ASSIGNMENT_BRIEF.md`.

### Message 2: Make the brief more actionable
Wanted: all requirements as tick-boxes, how to get top marks, what to submit, how scored, no missed details. Needed it well-structured for an LLM to reference. Rewrote `ASSIGNMENT_BRIEF.md` with full checklists, rubric detail, master checklist, LLM instructions.

### Message 3: Mark breakdown question
Asked for the scoring breakdown. Answered: Design Choices 25%, Evaluation 25%, Task Choice 20%, Implementation 20%, Presentation 10%. Key insight: 50% = justification + critical thinking.

### Message 4: Build a dashboard web app
Wants a web app to visualise the assignment. React app with sidebar navigation. Home page = overview with brief breakdown. Sidebar tabs for later expansion. Must follow best psychological attention principles — progressive disclosure, Zen presentation, big overview that zooms into detail. Must clearly show: what to submit, completion level, how much each part is worth, criteria. Not overwhelming. Research into how to best present info to humans. Sidebar can have different sections that open up later.

### Message 5: Set up project infrastructure
Referenced NEW_PROJECT_STARTER_PROMPT.md. Wants full project setup: CLAUDE.md, brain-dump, ARCHITECTURE, PRODUCT_VISION, APPROACHES, NICE_TO_HAVE, PROMPTS, docs/, data/insights, .claude/rules/.

### Message 6: V2 update — fill gaps
Referenced PROJECT_INITIATION_v2.md (updated version). Wants: check what hasn't been done yet from v2, implement it. V2 adds: MEMORY.md (cross-session auto-load), CHAT_INITIATION.md (handoff protocol), .claude/settings.json (hooks + permissions), .claude/hooks/ (precompact backup + blueprint reminder), Systems Architect prompt, cross-session continuity chain.
