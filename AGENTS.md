# AGENTS.md

Engineering rules for `@techletariats/commons`, the npm package shared by Communalists, Fedbook and Techletariats.
`CLAUDE.md` is a symlink to this file. Edit `AGENTS.md` only.

## Scope

- **Presentational only.** Components take props and render. No data fetching, Firebase, server actions, sessions, routing (`next/*`), contexts, app state or validation rules. Actions come in as callbacks; links come in through `asChild`.
- **Hooks are generic UI hooks** (`useMediaQuery`, `useDisclosure`): no I/O, no domain knowledge. Add one only when at least two projects need the same hook.
- **Types are generic.** Domain types (organizations, profiles, users) stay in the projects.
- **No Next.js dependency at runtime.** Components must render in plain React (Storybook here is `@storybook/react-vite`). `next` is a dev dependency only because `eslint-config-next` needs it to lint.

## Layout

| Path                       | What                                                                      |
| -------------------------- | ------------------------------------------------------------------------- |
| `src/index.ts`             | Root export: every public component and its props type                    |
| `src/components/atoms/`    | `name.tsx`, `name.stories.tsx`, `name.test.tsx` side by side              |
| `src/theme.css`            | Tailwind v4 tokens, shipped as-is to `dist/theme.css`                     |
| `src/types/`, `src/hooks/` | The `/types` and `/hooks` subpath exports                                 |
| `src/foundations/`         | Storybook pages for the tokens (colours, typography, radius). Not shipped |
| `config/`                  | ESLint, Prettier and tsconfig, shipped as-is and used by this repo too    |
| `.storybook/`              | Storybook config; `preview.css` mirrors a consuming app's `globals.css`   |
| `tsup.config.ts`           | Build: ESM and `.d.ts` into `dist/`, one entry per subpath export         |

## Components

- Start from the version in Communalists' `src/components/atoms/` (shadcn, `radix-nova` style) and keep its accessibility edits: `min-h-*` instead of `h-*`, no `whitespace-nowrap`, `max-w-full`, `border-control` on control edges, a solid `ring-ring` focus ring.
- Style with Tailwind classes and the theme's tokens only. No CSS modules, no inline colours, no new tokens without adding them to `theme.css` and the Colors story.
- Write class names in full. Tailwind scans `dist/` as text, so `rounded-${size}` never generates a class.
- Merge `className` with `cn` (from the `cn` package) and define variants with `cva`.
- Set `data-slot="<name>"` on the root element, like shadcn.
- Function components with a `React.ComponentProps<'element'>` based props type, exported by name with its `NameProps` type. No default exports.
- No `'use client'` unless the component uses state, effects or browser APIs. Primitives that need it (Radix with state) must add the directive and say so in their story.
- Every new export goes in `src/index.ts` (or the subpath's `index.ts`) and needs a changeset.

## Accessibility (WCAG 2.2 AA is the floor)

- Real elements: `button` for actions, `a` for navigation, `label` for every field.
- Keyboard use with a visible focus ring. Never remove outlines without a replacement ring.
- Text contrast 4.5:1, control edges and focus rings 3:1, in light and dark.
- Never rely on colour alone. Text links are underlined at rest.
- Targets at least 24×24px. Text wraps at 320px wide and 200% zoom.
- Animations respect reduced motion (`motion-safe:`).
- Icon-only controls need an `aria-label`; decorative icons are `aria-hidden`.

## Stories and tests

- Every component has a story file titled `Components/Atoms/<Name>` (or `Molecules`), covering each variant, disabled, invalid, long text, and at least one story with `globals: { theme: 'dark' }`.
- Use `play` functions with role-based queries (`getByRole`, `getByLabelText`) to test behaviour, and `fn()` for callbacks.
- `pnpm test` runs every story in Chromium with axe (`a11y: { test: 'error' }`), so a violation fails CI. Fix violations; don't disable rules or set `test: 'off'`.
- Every component also has a `name.test.tsx` (Vitest, Testing Library, jsdom) for its contract: rendered element, variants, `asChild`, callbacks, disabled.

## Configs

- `config/` is published. Changing a rule there changes every project's lint or formatting: treat it as a breaking change unless it only loosens a rule.
- `config/eslint.js` and `config/prettier.js` are plain ESM with a `.d.ts` beside them. Keep them free of paths specific to one project.
- `config/tsconfig.json` holds `compilerOptions` only. `paths`, `include` and plugins resolve relative to the file that declares them, so they belong in each project.

## Package

- `exports` in `package.json` is the public API. Adding a subpath needs an entry in `tsup.config.ts` (or `files`), the README, and a changeset.
- React, React DOM and Tailwind are peer dependencies. Runtime dependencies stay small (`cn`, `class-variance-authority`, `@radix-ui/react-*`).
- `sideEffects` is `["*.css"]`. Don't add module-level side effects to JS.
- Check `npm pack --dry-run` when changing `files`, `exports` or the build: only `dist/`, `config/`, `README.md`, `CHANGELOG.md` and `package.json` ship.
- Never publish by hand. The Release workflow publishes when the Version Packages pull request merges.

## Commands

Node 24.22.3 (`.nvmrc`) and pnpm 12.21.0 (`packageManager`). New dependency build scripts must be allowed or denied in `pnpm-workspace.yaml` with a comment saying why.

| Command                | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `pnpm format:check`    | Prettier (4 spaces; 2 for Markdown and YAML)                    |
| `pnpm lint`            | ESLint with `config/eslint.js` plus the Storybook plugin        |
| `pnpm typecheck`       | `tsc --noEmit`                                                  |
| `pnpm test`            | Unit tests and story tests with axe (needs Playwright Chromium) |
| `pnpm build`           | `dist/` with tsup                                               |
| `pnpm build-storybook` | `storybook-static/`, deployed by Vercel                         |
| `pnpm changeset`       | Record a release note and version bump                          |

Run all of them before calling a change done. CI runs the same list on every pull request.
