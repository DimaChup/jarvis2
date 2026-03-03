# Reusable Prompts

> Numbered prompts for common operations. Reference by number or slash command.

## Slash Command Mapping

| # | Prompt | Slash Command |
|---|--------|---------------|
| 1 | Critical Review | `/critical-review` |
| 2 | Session Resume | `/session-resume` |
| 3 | Brain-Dump Backfill | `/brain-dump-backfill` |
| 4 | Blueprint Update | `/blueprint-update` |
| 5 | Status Check | `/status-check` |
| 6 | What's Next | `/whats-next` |
| 7 | Save Insight | `/save-insight` |
| 8 | Session Wrap-Up | `/session-wrapup` |
| 9 | Doc Health | `/doc-health` |
| 10 | Stress Test | `/stress-test` |
| 11 | Systems Architect | `/architect` |

---

### 1. Critical Review
Brutally honest code review of [file/component]. Score 1-10 on: correctness, readability, performance, maintainability. List top 3 issues to fix.

### 2. Session Resume
Read CLAUDE.md, ARCHITECTURE.md, brain-dump.md (latest 5 entries). Summarise: what was I working on? What's left to do? Any blocked items?

### 3. Brain-Dump Backfill
Scan conversation history. Check every user message is recorded in brain-dump.md. Add any missing entries.

### 4. Blueprint Update
I just changed [module]. Update `docs/<module>.md` with new line numbers, data structures, and component tree. Also update ARCHITECTURE.md if file structure changed.

### 5. Status Check
Report: current branch, modified files, dev server status, pending tasks from NICE_TO_HAVE.md, any blocked items.

### 6. What's Next
Read NICE_TO_HAVE.md. Show top 3 items by 80/20 score. Recommend which to tackle now based on current project state.

### 7. Save Insight
Save this explanation to `data/insights.md`. Format: `## Topic — Date`, Context, Insight, Application.

### 8. Session Wrap-Up
Checklist: All messages in brain-dump? Blueprints updated? ARCHITECTURE.md current? All changes working? Anything left hanging?

### 9. Doc Health
Audit all documentation files. Flag: stale line numbers in blueprints, missing entries in ARCHITECTURE.md, outdated PRODUCT_VISION.md status table.

### 10. Stress Test [module]
Iterative refinement: review module -> rank issues by severity -> fix top 3 -> review again. Repeat until score >= 8/10.

### 11. Systems Architect (Pipeline Health)
You are the Systems Architect for this project. Run these checks:
1. **Doc Health**: Is CLAUDE.md lean (<100 lines)? Is MEMORY.md free of duplicates? Are all docs/<module>.md blueprints up to date with actual code? Is ARCHITECTURE.md accurate?
2. **Blueprint Coverage**: Every module >500 lines should have a docs/<module>.md. Any missing?
3. **Context Budget**: Is Tier 0 (CLAUDE.md + MEMORY.md) under ~200 lines total? Any bloat?
4. **Stale Pointers**: Do all file paths in CLAUDE.md and ARCHITECTURE.md still exist?
5. **Brain-Dump Backlog**: Are there user ideas in brain-dump.md not routed to their proper doc?
6. **CHAT_INITIATION.md**: Does the module tracker match what actually exists in docs/?
7. **NICE_TO_HAVE.md**: Are scores still accurate? Any completed items to remove?
List everything you find. Fix what you can. Flag what needs user input.

---

## FAQ

*(Add recurring questions here)*
