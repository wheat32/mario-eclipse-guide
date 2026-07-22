# CLAUDE.md

All engineering conventions and project decisions for this repo live in
[`AGENTS.md`](./AGENTS.md). Read it before making changes.

Key reminders (see `AGENTS.md` for the full rationale):

- The Angular app root is **`src/`**; run `npm`/`ng` commands from there.
- **Allman / GNU brace style**, and **always** brace control-flow statements.
- **Prettier is intentionally not used** (it can't do Allman braces).
- Modern Angular 22: standalone components, signals, `inject()`, `@if`/`@for`,
  `input()`/`output()`, `OnPush`, lazy `loadComponent` routes.
