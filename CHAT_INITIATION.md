# Chat Initiation — HeroBot Dashboard

> How to start a new chat for any module. Paste one line and the LLM immediately knows what to read.

## Quick Start Pattern

```
Work on [MODULE]. Read docs/<module>.md first. Update it when done.
```

---

## Copy-Paste Starters

### Dashboard Overview Page
```
Work on the Overview page. Read docs/overview-page.md first. Update it when done.
The overview page is dashboard/src/components/Overview.jsx — 7 sections showing assignment brief at a glance.
```

### Dashboard App Shell
```
Work on the Dashboard app. Read docs/dashboard.md first. Update it when done.
App shell is dashboard/src/App.jsx, sidebar is dashboard/src/components/Sidebar.jsx.
```

### Marking Guide Page (not yet built)
```
Build the Marking Guide page. Read ASSIGNMENT_BRIEF.md section E for the detailed rubric.
Read docs/dashboard.md for component conventions. Create the page in dashboard/src/components/MarkingGuide.jsx.
```

### Supervised Learning Task (not yet built)
```
Work on Task 1: Supervised Learning. Read ASSIGNMENT_BRIEF.md for requirements.
Read APPROACHES.md for current decisions. Update both when done.
```

### Unsupervised Learning Task (not yet built)
```
Work on Task 2: Unsupervised Learning. Read ASSIGNMENT_BRIEF.md for requirements.
Read APPROACHES.md for current decisions. Update both when done.
```

### Reinforcement Learning Task (not yet built)
```
Work on Task 3: Reinforcement Learning. Read ASSIGNMENT_BRIEF.md for requirements.
Read APPROACHES.md for current decisions. Update both when done.
```

### Architecture / Systems Review
```
You are the Systems Architect. Run the architect workflow from PROMPTS.md prompt #11.
```

---

## Module Tracker

| Module | Main file(s) | Blueprint | Lines | Status |
|--------|-------------|-----------|-------|--------|
| Overview page | `dashboard/src/components/Overview.jsx` | `docs/overview-page.md` | ~320 | Done |
| Dashboard shell | `dashboard/src/App.jsx` + `Sidebar.jsx` | `docs/dashboard.md` | ~140 | Done |
| Marking Guide | — | — | — | Not started |
| Submission Checklist | — | — | — | Not started |
| Task 1: Supervised | — | — | — | Not started |
| Task 2: Unsupervised | — | — | — | Not started |
| Task 3: Reinforcement | — | — | — | Not started |

---

## Specialised Role Starters

### Critic
```
You are a harsh but constructive critic. Review [component/file] against the SEMTM0016 marking criteria in ASSIGNMENT_BRIEF.md. Score each criterion 1-10 and list specific improvements.
```

### UX Reviewer
```
You are a UX expert. Review the dashboard at localhost:5173. Check: visual hierarchy, progressive disclosure, cognitive load, colour consistency, accessibility. Be specific with improvements.
```

### Code Reviewer
```
Run prompt #1 (Critical Review) from PROMPTS.md on [file].
```
