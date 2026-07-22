# AGENTS.md

Engineering conventions and project decisions for the **Super Mario Eclipse Guide**.
This file is the single source of truth for how code in this repo is written.
`CLAUDE.md` simply points here.

## Project layout

The Angular application lives in the **`src/`** subdirectory (the Angular project
root), so its own source is at `src/src/`. Run all `npm`/`ng` commands from `src/`.

```
src/                      ← Angular project root (package.json, angular.json)
  public/
    images/               ← static assets served at /images
      guides/             ← guide screenshots
  src/
    app/
      data/               ← content: stages.ts (collectibles), guides.ts
      pages/              ← one folder per routed page (home, checklist, guides, guide-detail)
      services/           ← app-wide services (progress.service.ts)
      app-assets.ts       ← centralized image paths
      models.ts           ← shared TypeScript interfaces
```

## Code style

### Brace style — Allman (GNU), always braced

- **Allman / GNU brace style** where the language allows it: the opening brace
  goes on its **own line**, aligned with the statement it opens.
- **Every** control-flow statement is wrapped in braces — `if`, `else`, `for`,
  `while`, `switch` cases with bodies, `try`/`catch` — even single statements.
  No brace-less one-liners.

```ts
if (collected.has(id))
{
  collected.delete(id);
}
else
{
  collected.add(id);
}
```

Applies to `.ts` files. For **decorator metadata** and **object/array literals**,
the brace stays on the same line as the assignment (that is idiomatic TS/JS and
not a control-flow block):

```ts
@Component({
  selector: 'app-home',
})
export class Home
{
  // ...
}
```

Short **expression-bodied arrow functions** (`x => x.id`) stay as-is — they are
expressions, not control-flow blocks, so they are not forced onto Allman braces.

### Prettier is intentionally NOT used

Prettier cannot emit Allman braces (it always uses same-line/K&R braces), so it
directly conflicts with the rule above. **Do not run Prettier** on this repo and
do not enable format-on-save with Prettier — it will silently rewrite the style.
The `.prettierrc` was removed for this reason. Formatting is done by hand to the
rules in this document.

### Other conventions

- 2-space indentation, single quotes, trailing commas in multi-line literals.
- `printWidth` guideline ~100 columns.

## Angular practices (Angular 22)

Use modern, standalone-first Angular. Specifically:

- **Standalone components only** — no `NgModule`. Declare imports in the
  component's `imports` array.
- **Signals** for all reactive state (`signal`, `computed`, `effect`). Do not
  introduce RxJS `BehaviorSubject` for local state.
- **`inject()`** for dependency injection rather than constructor parameters.
- **New control-flow syntax** in templates: `@if`, `@for` (with `track`),
  `@switch`. Never `*ngIf` / `*ngFor`.
- **`input()` / `output()`** signal functions instead of the `@Input()` /
  `@Output()` decorators.
- **`ChangeDetectionStrategy.OnPush`** on every component.
- **Lazy `loadComponent`** routes in `app.routes.ts`.
- Component members that are only used by the template are marked `protected`;
  injected services and constants are `readonly`.
- Templates live in separate `.html` files; component-specific styles in `.css`.

## Data & content

- All collectible/guide content is data-driven in `src/src/app/data/`.
- Every `Collectible.id` and `Stage.id` is **stable and unique** — they are used
  as `localStorage` keys and scroll anchors. Never renumber a shipped id.
- Player progress is stored in `localStorage` under `sme-progress-v1` via
  `ProgressService`. It is the only source of persisted state. localStorage is
  **origin-scoped (host + port)**, so the dev port is pinned to **4200** in
  `angular.json` (`serve.options.port`) — otherwise `ng serve` drifting to 4201
  after a restart makes progress "disappear". The checklist also has
  **Export/Import** buttons (`exportBackup`/`restore`) for an origin-independent
  backup file.

- **Theme-adaptive Bootstrap classes only.** Use `text-body-secondary` (not
  `text-muted`), `bg-body-tertiary`/`bg-body-secondary` (not `bg-light`), and
  `text-bg-secondary` (not `text-bg-light`) so text/backgrounds work in both
  color modes. Fixed light/dark classes are OK only on the always-dark hero.
- Guides are linked to collectibles through the `GUIDE_LINKS` map at the bottom
  of `stages.ts` (id → guideId), keeping the shine lists clean.

### Collectible data status — complete

Totals: **253 Shines / 420 Blue Coins / 673 items**. Grouped into
`Classic — Super Mario Sunshine` and `Eclipse — New Areas` (the `group` field on
`Stage`, rendered as headers in the checklist side nav). Delfino Airstrip is its
own area, ordered above Delfino Plaza.

- **Classic (vanilla)**: 120 Shines + 240 Blue Coins. Every Blue Coin has a
  location/how-to hint sourced from Super Mario Wiki (Corona's 10 use the Fire
  Shrine locations, where Eclipse relocates them).
- **Eclipse**: 133 new Shines + 180 new Blue Coins, transcribed from the *Super
  Mario Eclipse Official Player's Guide* PDF:
  - 8 Isle Delfino transit-hub Shines (Delfino Express, Ricco Station, Giovane
    Creek, Bollente Crypt, Arido Trail, Marea Reef, Arcobaleno Cove, Sonnolento
    Grove). Fire Shrine has no Shine (the 240th is never birthed).
  - 79 Shines across the 13 new areas.
  - 46 Shines across Peach's Castle's 29 warp-painting bonus levels + the secret
    mirror star.
  - 180 Blue Coins with location hints (Blue Coin Hunt section).
- **Graffiti Blue Coins name the character and color** (per the guide's Coins
  Key): Shadow Mario's marks are red **M**, and "graffiti pairs" are red
  **△ / X / O** (clean one, race to its match). Hidden coins ("?") and the
  brown/blue hidden markings keep their sourced descriptions — nothing is
  colored by assumption.

Guides: `guides.ts` holds 11 guides — the Airstrip-return guide, base-game
"hardest Shine" guides (Lily Pad Ride, Watermelon Festival, Yoshi's Fruit
Adventure, Pianta Village 100-Coin, Pachinko Game), and Eclipse guides
transcribed from the Player's Guide (Secret of the Shed, Climbing to Erto Peak,
The Erto-uption). Guide links live in the `GUIDE_LINKS` map at the bottom of
`stages.ts`. Guide detail pages support screenshots via the `image` field
(place files in `src/public/images/guides/`).

### Theming

`ThemeService` (`services/theme.service.ts`) applies Bootstrap's color mode
(`data-bs-theme` on `<html>`) from a Light/Dark/Auto choice, defaulting to
**Auto** (system, via `prefers-color-scheme`) and persisting to localStorage
(`sme-theme`). The picker is a dropdown in the navbar. Dark overrides for custom
styles live under `[data-bs-theme='dark']` in `styles.css`.

## Images

Static images go in `src/public/images/` and are referenced by paths centralized
in `src/src/app/app-assets.ts`. Current assets:

| Purpose            | File                               |
| ------------------ | ---------------------------------- |
| Banner (home hero) | `super-mario-sunshine-banner.png`  |
| Shine Sprite icon  | `shine-sprite.png`                 |
| Blue Coin icon     | `SMSbluecoin.png`                  |

The banner is a transparent PNG with dark artwork, so it is shown on a dark hero
background.
