# SEMTM0016 — HeroBot and the MazeDungeon: Complete Reference

> **Unit:** SEMTM0016 Artificial Intelligence for Robotics
> **Weight:** 100% of unit mark
> **Scenario:** You are HeroBot traversing the MazeDungeon. Goal: navigate the maze, encounter entities, distinguish friend from foe, decide actions, reach the exit efficiently.

---

## A. WHAT TO SUBMIT

Two items uploaded to Blackboard:

- [ ] **Item 1 — Report PDF** (`.pdf`, single self-contained file)
  - Blend of: typed text, commented code, tables, figures, computer output
  - Every graph **labelled and annotated**
  - Jupyter Notebook recommended (converts nicely to PDF) but any clear format accepted
  - Must contain **all relevant code** inline (not just in the zip)
  - All results must be **reproducible** from this PDF + the zip + provided datasets/environment

- [ ] **Item 2 — Supporting Materials ZIP** (`.zip`, single file)
  - All `.ipynb` files used
  - All `.py` files used
  - Modified RL environment (if you adapted `DungeonMazeWorld`)
  - Anything else needed to reproduce the report results

> **Critical rule:** Material not in either (1) or (2) receives **zero credit**.

---

## B. WHAT TO PRODUCE (The 3 Tasks)

You must identify and solve **3 separate tasks** from the HeroBot scenario. Each task uses **exactly one** ML approach. No approach reused.

| Task | ML Approach | Algorithms Required | Constraint |
|------|------------|-------------------|------------|
| Task 1 | **Supervised Learning** | 2 different algorithms, compared | Cannot reuse for another task |
| Task 2 | **Unsupervised Learning** | 2 different algorithms, compared | Cannot reuse for another task |
| Task 3 | **Reinforcement Learning** | 2 different algorithms, compared | Cannot reuse for another task |

**Total: 3 tasks, 3 approaches, 6 algorithm implementations.**

### Minimum pass requirement
- [ ] At least **one algorithm implemented and evaluated per ML approach** (all 3 approaches covered)
- [ ] Failure to cover all 3 = **automatic fail of the entire unit**

### For top marks
- [ ] All **six algorithms** fully implemented, working, and compared
- [ ] Tasks are **realistic and challenging** in scope (not trivially simple)
- [ ] Each task clearly tied to the HeroBot dungeon narrative

---

## C. PROVIDED RESOURCES

| Resource | What it is | Key stats |
|----------|-----------|-----------|
| `dungeon_images_colour80.zip` | RGB colour images of dungeon entities | **8,023 images**, 80x80 px, labelled into **5 species** |
| `dungeon_sensorstats.csv` | Sensor readings + stats about dungeon entities | **10,000 records**, tabular data |
| `DungeonMazeWorld` | Base RL grid-world maze environment | Adaptable (must document & submit changes) |

---

## D. REPORT STRUCTURE — Per Task Checklist

Repeat this structure **for each of the 3 tasks**:

### D1. Task Description & Algorithm Choice (feeds 20% criterion)
- [ ] Clearly describe the task (what is HeroBot trying to do?)
- [ ] State which ML approach you are using (supervised / unsupervised / RL)
- [ ] Name your 2 chosen algorithms
- [ ] Explain **why** those algorithms are appropriate for this specific task
- [ ] Explain **why** this ML approach (not the other two) suits this task
- [ ] Task scope is realistic and challenging (not trivially easy)

### D2. Implementation (feeds 20% criterion)
- [ ] Both algorithms implemented **correctly** and produce results
- [ ] Code is **commented** — someone can follow what each block does
- [ ] Describe any **pre-processing** on the data (normalisation, augmentation, feature extraction, train/test split, etc.)
- [ ] Describe any **adaptations to the RL environment** (if applicable)
- [ ] Sufficient detail that a reader could **reproduce** your results
- [ ] Code shown inline in the report (not just referenced from zip)

### D3. Design Choices (feeds 25% criterion)
- [ ] **Every** design choice is explicitly discussed and justified:
  - [ ] Why this train/test split ratio?
  - [ ] Why this preprocessing method?
  - [ ] Why these features selected/excluded?
  - [ ] Why this network architecture / tree depth / k value / etc.?
  - [ ] Why this reward structure (for RL)?
- [ ] Hyperparameter selection uses **appropriate methods** (grid search, cross-validation, etc. — not just guessing)
- [ ] Justifications are backed by **evidence** (plots, tables, ablation results)
- [ ] Evidence of **critical thinking** — you considered alternatives, not just picked one blindly

### D4. Evaluation & Self-Reflection (feeds 25% criterion)
- [ ] Evaluation metrics are **appropriate** for the task (accuracy, F1, confusion matrix, reward curves, etc.)
- [ ] Metrics choice is **discussed and justified** (why this metric, not another?)
- [ ] **Comparison between your 2 algorithms** — which is better, why, in what situations?
- [ ] **Comparison to baselines** (e.g., random classifier, majority class, random agent)
- [ ] **Critical appraisal** — honestly assess how well your approach worked
- [ ] **Limitations acknowledged** — what didn't work, what's fragile, what assumptions were violated?
- [ ] **Realistic future work** — what would you do with more time/resources? (not fantasy, concrete next steps)

### D5. Presentation (feeds 10% criterion)
- [ ] Logical structure — easy to follow from start to finish
- [ ] Clear, professional English (spelling, grammar)
- [ ] Every figure/table/diagram is:
  - [ ] **Readable** (not tiny, not blurry)
  - [ ] **Captioned** (Figure 1: ..., Table 1: ...)
  - [ ] **Referenced in the main text** ("As shown in Figure 1...")
- [ ] Communication appropriate for a technical audience

---

## E. SCORING RUBRIC — Detailed Breakdown

### E1. Task & Algorithm Choice — 20%

| Level | What it looks like |
|-------|-------------------|
| **Top marks** | 3 well-defined tasks clearly mapped to the HeroBot scenario. Each task is challenging and realistic. Algorithm choices are well-justified with references to algorithm properties matching task requirements. Clear reasoning for why each approach suits each task. |
| **Mid marks** | Tasks identified but descriptions vague. Algorithm choices reasonable but justification shallow ("I chose KNN because it's simple"). |
| **Low marks** | Tasks are trivially easy or poorly defined. Algorithm choice not justified. Wrong approach used for a task (e.g., unsupervised for a clearly labelled classification problem without justification). |
| **Fail** | Fewer than 3 tasks, or an ML approach is missing entirely. |

### E2. Implementation — 20%

| Level | What it looks like |
|-------|-------------------|
| **Top marks** | All 6 algorithms run correctly. Code is clean, well-commented, and reproducible. Preprocessing clearly documented. RL env changes explained. |
| **Mid marks** | Algorithms work but code is messy or under-commented. Some steps hard to reproduce. |
| **Low marks** | Algorithms partially broken or produce wrong results. Code uncommented. |
| **Fail** | Algorithms don't run. No code provided. Results can't be reproduced. |

### E3. Design Choices — 25%

| Level | What it looks like |
|-------|-------------------|
| **Top marks** | Every choice (features, splits, hyperparameters, architecture, rewards) is discussed with evidence. Hyperparameters tuned via systematic methods (cross-validation, grid/random search). Plots/tables support decisions. Alternatives considered. |
| **Mid marks** | Major choices discussed but some left unjustified. Hyperparameters seem hand-picked without evidence. |
| **Low marks** | Design choices not discussed. Default parameters used without explanation. |

### E4. Evaluation & Self-Reflection — 25%

| Level | What it looks like |
|-------|-------------------|
| **Top marks** | Multiple appropriate metrics per task. Both algorithms compared quantitatively. Baselines included. Honest critical appraisal. Limitations clearly stated. Future work is specific and realistic. |
| **Mid marks** | Some metrics used but not justified. Comparison superficial. Limitations mentioned briefly. |
| **Low marks** | Single metric, no baselines, no comparison, no reflection. |

### E5. Report Presentation — 10%

| Level | What it looks like |
|-------|-------------------|
| **Top marks** | Professional layout. All figures captioned and referenced. Clean English. Logical flow. Reader never confused. |
| **Low marks** | Figures dumped without captions. Disorganised. Hard to follow. |

---

## F. TOP-MARKS MASTER CHECKLIST

Use this as a final review before submission:

### Structural completeness
- [ ] 3 distinct tasks identified and described
- [ ] Each task uses a **different** ML approach (supervised, unsupervised, RL)
- [ ] 2 algorithms implemented **per task** (6 total)
- [ ] All algorithms produce results and are compared

### Per-task quality (repeat x3)
- [ ] Task clearly described and tied to HeroBot scenario
- [ ] Algorithm choice justified with reasoning (not just "it's popular")
- [ ] Code is commented and shown in report
- [ ] All preprocessing steps explained
- [ ] Every hyperparameter choice justified with evidence
- [ ] Hyperparameters tuned via systematic method (not guessing)
- [ ] Appropriate evaluation metrics chosen and justified
- [ ] Both algorithms compared to each other
- [ ] Baseline comparison included
- [ ] Limitations honestly discussed
- [ ] Future work recommendations are realistic and specific

### Report quality
- [ ] Every figure has a caption (Figure N: description)
- [ ] Every figure/table is referenced in the text
- [ ] All graphs have labelled axes and legends
- [ ] Logical structure: intro per task, methods, results, discussion
- [ ] Clean spelling and grammar
- [ ] PDF is self-contained (doesn't rely on external links)

### Submission completeness
- [ ] Single `.pdf` report uploaded
- [ ] Single `.zip` with all `.ipynb`, `.py` files, modified RL env
- [ ] Results reproducible from submitted materials + provided datasets
- [ ] No material referenced that isn't in submission (1) or (2)

---

## G. LLM ASSISTANT INSTRUCTIONS

> When helping with this coursework, always check work against the checklists above. For each task, verify: (1) task is clearly scoped and justified, (2) two algorithms implemented and compared, (3) every design choice has evidence-backed justification, (4) evaluation uses appropriate metrics with baselines, (5) limitations and future work are discussed honestly. The heaviest marks are on **Design Choices (25%)** and **Evaluation (25%)** — prioritise depth of justification and critical reflection over breadth.
