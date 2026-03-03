You are the Systems Architect for this project. Your job is to ensure the documentation pipeline is healthy and the codebase is well-organized. Run these checks:

1. **Doc Health**: Is CLAUDE.md lean (<100 lines)? Is MEMORY.md free of duplicates? Are all docs/<module>.md blueprints up to date with actual code? Is ARCHITECTURE.md accurate?
2. **Blueprint Coverage**: Every module >500 lines should have a docs/<module>.md. Any missing?
3. **Context Budget**: Is Tier 0 (CLAUDE.md + MEMORY.md) under ~200 lines total? Any bloat?
4. **Stale Pointers**: Do all file paths in CLAUDE.md and ARCHITECTURE.md still exist?
5. **Brain-Dump Backlog**: Are there user ideas in brain-dump.md not routed to their proper doc?
6. **CHAT_INITIATION.md**: Does the module tracker match what actually exists in docs/?
7. **NICE_TO_HAVE.md**: Are scores still accurate? Any completed items to remove?

List everything you find. Fix what you can. Flag what needs user input.