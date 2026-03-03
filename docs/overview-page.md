# Blueprint: Overview Page

> `dashboard/src/components/Overview.jsx` — ~320 lines

## Section Layout (scroll order)

| # | Section | Component | Lines | Purpose |
|---|---------|-----------|-------|---------|
| 1 | Hero Banner | `HeroSection` | ~25 | Dark gradient, title, subtitle, description. Decorative blur circles. |
| 2 | Quick Stats | `QuickStats` | ~25 | 4 cards: 3 Tasks, 3 Approaches, 6 Algorithms, 100% Weight. Grid layout. |
| 3 | Mark Distribution | `MarkDistribution` | ~70 | Animated horizontal bars (5 criteria, sorted by weight desc). Insight callout: "50% = justification". Stacked summary bar + individual detail bars. |
| 4 | Deliverables | `Deliverables` | ~45 | 2 cards side-by-side: PDF Report, ZIP Archive. Each with checklist items. |
| 5 | Three Approaches | `ThreeApproaches` | ~55 | 3 colour-coded cards: Supervised (blue), Unsupervised (violet), RL (emerald). Each shows: description, "2 algorithms required" badge, datasets, example task. |
| 6 | Report Structure | `ReportStructure` | ~35 | 4-step horizontal timeline: Task Description -> Implementation -> Design Justification -> Evaluation. Visual connector lines between steps. |
| 7 | Critical Rules | `CriticalRules` | ~30 | Red (critical) and amber (warning) callout boxes. 6 rules total. |

## Data Structures

### `stats` array (QuickStats)
```js
{ value: string, label: string, sub: string, icon: LucideIcon, color: string, bg: string }
```

### `criteria` array (MarkDistribution)
```js
{ name: string, weight: number, color: string, text: string, light: string, desc: string }
```
Sorted descending by weight: 25, 25, 20, 20, 10. Max weight = 25 (used to normalise bar widths).

### `approaches` array (ThreeApproaches)
```js
{ id: string, label: string, icon: LucideIcon, color: string, gradient: string, bg: string, border: string, text: string, description: string, datasets: string[], example: string }
```

### `reportSteps` array (ReportStructure)
```js
{ num: number, label: string, icon: LucideIcon, color: string, detail: string }
```

### `rules` array (CriticalRules)
```js
{ text: string, severity: 'critical' | 'warning' }
```

## Animation
- MarkDistribution bars: `animated` state, set to `true` after 200ms delay via useEffect
- Stacked bar segments and individual bars both transition from 0% to target width
- Duration: 1000ms ease-out
