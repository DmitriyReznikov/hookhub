# HookHub — MVP Spec

## 1. Overview

HookHub is a directory of open source **Claude Code hooks**. Hooks are published in GitHub repositories, and HookHub lists them in one place so developers can browse them and go to the source.

**MVP scope:** show a list of hooks. No accounts, no submissions, no installs, no search backend.

### What is a Claude Code hook?

Hooks are user-defined shell commands, HTTP endpoints, or LLM prompts that Claude Code runs at fixed points in its lifecycle. They're configured in Claude Code settings files. The main events:

| Cadence | Events | Typical use |
|---|---|---|
| Once per session | `SessionStart`, `SessionEnd` | Load context, clean up, log the session |
| Once per turn | `UserPromptSubmit`, `Stop` | Check prompts, notify when Claude finishes |
| Every tool call | `PreToolUse`, `PostToolUse` | Block dangerous commands (exit code 2), auto-format after `Edit`/`Write` |

`PreToolUse` and `PostToolUse` take a `matcher` (for example `Edit|Write`) that limits which tools trigger the hook.

Reference: https://code.claude.com/docs/en/hooks

## 2. Goals and non-goals

**Goals (MVP)**
- Show all hooks on the main page in a responsive grid.
- Each hook shows its name, category, description, and a link to its GitHub repo.
- Fast and static: the page can be prerendered, with no runtime data fetching.

**Non-goals (deferred)**
- User accounts, login, favorites
- Submitting or editing hooks through the UI
- Search, filtering, sorting (see §8)
- Detail pages per hook
- Live GitHub data (stars, last commit)
- Install commands or one-click install

## 3. Data model

```ts
// lib/hooks.ts
export type HookCategory =
  | "Security"
  | "Code Quality"
  | "Testing"
  | "Git"
  | "Notifications"
  | "Logging"
  | "Context"
  | "Workflow";

export interface Hook {
  id: string;          // stable slug, e.g. "block-rm-rf"
  name: string;        // display name
  category: HookCategory;
  description: string; // 1–2 sentences, plain text, ≤ 200 chars
  repoUrl: string;     // https://github.com/<owner>/<repo>[/tree/...]
}
```

### Categories

| Category | Covers | Typical events |
|---|---|---|
| Security | Block dangerous commands, protect secrets/files | `PreToolUse` |
| Code Quality | Formatting, linting, type-checking after edits | `PostToolUse` |
| Testing | Run tests after changes, enforce TDD | `PostToolUse`, `Stop` |
| Git | Auto-commit, branch guards, commit message checks | `PreToolUse`, `Stop` |
| Notifications | Desktop / Slack / sound alerts | `Stop`, `Notification` |
| Logging | Audit trails, session transcripts, metrics | any |
| Context | Inject project context or memory | `SessionStart`, `UserPromptSubmit` |
| Workflow | Anything else that automates the dev loop | any |

The category list is a closed set in the MVP. Add new categories by editing the type.

### Data source

- Hooks are stored in a typed, static array in `lib/hooks.ts` (or `data/hooks.json` with a type assertion), curated by hand and kept in git.
- Every entry must link to a public GitHub repository.
- Seed with about 12–20 entries taken from these community collections. Check every repo URL by hand before adding it.
  - https://github.com/hesreallyhim/awesome-claude-code (broad list, has a hooks section)
  - https://github.com/karanb192/claude-code-hooks
  - https://github.com/hasna/open-hooks
  - https://github.com/CodyLunders/claude-code-hooks-library
  - https://github.com/ithiria894/awesome-claude-code-hooks
  - https://github.com/pascalporedda/awesome-claude-code

## 4. Pages

### `/` — Home (the only page in the MVP)

**Layout**
- **Header:** "HookHub" wordmark and a one-line tagline, e.g. "Discover open source hooks for Claude Code."
- **Intro (optional, short):** one sentence explaining what hooks are, linking to the Claude Code hooks docs.
- **Grid:** one card per hook.
- **Footer:** a link to the HookHub repo, and a note that listed hooks belong to their authors.

**Grid**
- Responsive columns: 1 on mobile (< 640px), 2 on `sm`, 3 on `lg`, 4 on `xl`.
- Consistent gap. Cards in a row are the same height.
- Order: alphabetical by `name` (deterministic).
- Show the total count above the grid, e.g. "24 hooks".

**Hook card**
- Category badge (small pill, one color per category)
- Name (heading)
- Description (clamped to 3 lines)
- "View on GitHub →" link to `repoUrl`, opening in a new tab with `rel="noopener noreferrer"`
- Hover state: subtle border/shadow change
- The whole card may be clickable, but the link must be one real `<a>` element (no nested interactive elements)

**Empty state:** if the list is empty, show "No hooks yet."

## 5. Technical approach

Stack (already in the repo): Next.js 16 (App Router), React 19, TypeScript, Tailwind v4.

- `app/page.tsx` is a **Server Component**. It imports the static hooks array and renders the grid. No client JS is needed for the MVP.
- Components:
  - `components/HookGrid.tsx` — takes `hooks: Hook[]` and renders the grid
  - `components/HookCard.tsx` — renders a single card
  - `components/CategoryBadge.tsx` — maps category → color
- The data is a static import with no fetch, so the page prerenders at build time. `cacheComponents: true` is enabled in `next.config.ts`. If we later load the list from GitHub or a DB, read the bundled `use-cache` / Cache Components docs before adding that fetching (see `CLAUDE.md`).
- Styling: Tailwind utility classes. Theme tokens go in `app/globals.css` (`@theme inline`). Use `font-sans` (Geist) explicitly on the page root.
- Support dark mode through `prefers-color-scheme`, using the existing CSS variables.
- Metadata: set `title` / `description` in `app/layout.tsx` (replacing the create-next-app defaults).

## 6. Acceptance criteria

1. Visiting `/` shows every hook from the data file in a grid.
2. Each card shows name, category, description, and a working GitHub link that opens in a new tab.
3. The grid reflows to 1/2/3/4 columns at the breakpoints above without horizontal scrolling.
4. Long descriptions are clamped and don't break the card layout.
5. `npm run build` succeeds, and `/` is reported as a static (prerendered) route.
6. `npm run lint` passes.
7. Accessibility: cards use semantic markup (`<ul>/<li>` or `<article>`), links have descriptive text, and color contrast meets WCAG AA in light and dark mode.

## 7. Data validation

- Build-time type checking enforces the `Hook` shape and the `HookCategory` union.
- `id` values are unique.
- `repoUrl` starts with `https://github.com/`.
- (Optional) A small check script or test enforces the last two.

## 8. Future ideas (post-MVP)

- Filter by category (chips) and client-side text search
- Show the hook event(s) (`PreToolUse`, `Stop`, …) as a field and filter
- GitHub stats (stars, last updated) fetched and cached with `use cache`
- Hook detail page with README excerpt and example `settings.json` snippet
- Submissions via GitHub PR or a form
- Sorting (popular, newest)

## 9. Open questions

- Should a single repo that ships many hooks (e.g. a collection) appear as one card or one card per hook? *Proposed for MVP: one card per individual hook, with `repoUrl` deep-linking to the hook's folder when possible.*
- Should the event type be shown in the MVP? It's cheap to add, and it's the most useful extra field for users.
