# @techletariats/commons

The shared package for the Techletariats projects ([Communalists](https://github.com/techletariats/communalists), [Fedbook](https://github.com/techletariats/fedbook) and [Techletariats](https://github.com/techletariats/techletariats)): presentational React components, Tailwind v4 design tokens, ESLint, Prettier and TypeScript configs, shared types, and generic UI hooks.

Accessibility comes first: everything here meets WCAG 2.2 AA in light and dark, and Storybook's axe checks fail the build when it doesn't.

## What belongs here

| Belongs here                                                     | Stays in each project                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------- |
| Presentational components: props in, UI out                      | Business logic, validation rules, domain types                |
| Design tokens (`theme.css`)                                      | Data fetching, Firebase, server actions, sessions             |
| ESLint, Prettier and TypeScript configs                          | Routing (`next/link`, `next/navigation`), app state, contexts |
| Generic types (`ColorScheme`, `AsChildProps`)                    | Translations and copy                                         |
| Generic UI hooks (`useMediaQuery`, `useDisclosure` and the like) | Hooks that load or save anything                              |

A component that needs data takes it as props. A component that needs an action takes a callback (`onSelect`, `formAction`). Links work through `asChild`, so each app passes its own `next/link`:

```tsx
<Button asChild variant="outline">
  <Link href="/find">Find organizations</Link>
</Button>
```

## Install

Needs React 19 and Tailwind CSS v4. The examples assume a Next 16 app.

```bash
pnpm add @techletariats/commons
```

## Exports

| Import                             | What's in it                                                         |
| ---------------------------------- | -------------------------------------------------------------------- |
| `@techletariats/commons`           | Components: `Button` (and `buttonVariants`), `Input`                 |
| `@techletariats/commons/theme.css` | Tailwind v4 `@theme` tokens: colours (light and dark), fonts, radius |
| `@techletariats/commons/eslint`    | Flat config: Next core web vitals, TypeScript, Prettier, ignores     |
| `@techletariats/commons/prettier`  | 4 spaces, single quotes, semicolons, ES5 commas, Tailwind class sort |
| `@techletariats/commons/tsconfig`  | Base `compilerOptions` for Next 16 + React 19, strict                |
| `@techletariats/commons/types`     | `ColorScheme`, `ThemePreference`, `AsChildProps`                     |
| `@techletariats/commons/hooks`     | Generic UI hooks. Empty until two projects need the same hook        |

### Theme (`theme.css`)

In `src/app/globals.css`, import it right after Tailwind, and add an `@source` so Tailwind generates the classes the components use (Tailwind skips `node_modules` unless told):

```css
@import 'tailwindcss';
@import '@techletariats/commons/theme.css';

@source '../../node_modules/@techletariats/commons/dist';
```

The `@source` path is relative to the CSS file. This replaces the `@custom-variant dark`, `@theme inline`, `:root`, `.dark` and `@layer base` blocks copied from Communalists. Keep the app's own imports such as `tw-animate-css` and `shadcn/tailwind.css` if its shadcn atoms use them.

- **Colours** are OKLCH CSS variables (`--background`, `--primary`, `--control`, `--ring`…), used as Tailwind classes: `bg-primary`, `text-muted-foreground`, `border-control`. Interactive controls use `border-control` (at least 3:1, WCAG 1.4.11); `border` is for decorative lines.
- **Dark mode** is the `.dark` class on `<html>`, as `next-themes` sets with `attribute="class"`.
- **Fonts:** `font-sans` reads `--font-geist-sans` and `font-mono` reads `--font-geist-mono`. Load Geist with `next/font` and put its variables on `<html>`:

  ```tsx
  import { Geist, Geist_Mono } from 'next/font/google';

  const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin', 'latin-ext', 'vietnamese'] });
  const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin', 'latin-ext', 'vietnamese'] });

  <html className={`${geistSans.variable} ${geistMono.variable}`}>
  ```

- **Radius** derives from `--radius` (0.625rem): `rounded-sm` to `rounded-4xl`.
- **Spacing and the type scale** are Tailwind's defaults.

### Components

```tsx
import { Button, Input } from '@techletariats/commons';

<label htmlFor="email">Email</label>
<Input id="email" type="email" />
<Button variant="outline">Join</Button>
```

`Button` variants: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`. Sizes: `xs`, `sm`, `default`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`. `className` is merged with [`cn`](https://github.com/shadcn-ui/cn), so a project can override any class (Communalists adds `capitalize`). Use `aria-disabled` instead of `disabled` when focus should stay on the button while a request runs.

They have no `'use client'` and work in Server and Client Components.

### ESLint

`eslint.config.mjs` (needs `eslint`, `eslint-config-next` and `eslint-config-prettier`, which a Next app already has):

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import commons from '@techletariats/commons/eslint';

export default defineConfig([...commons, globalIgnores(['src/generated/**'])]);
```

### Prettier

`prettier.config.mjs` (needs `prettier` and `prettier-plugin-tailwindcss`). Point `tailwindStylesheet` at the app's CSS so classes sort with the theme's tokens:

```js
import commons from '@techletariats/commons/prettier';

const config = { ...commons, tailwindStylesheet: './src/app/globals.css' };

export default config;
```

### TypeScript

`tsconfig.json`. Paths, includes and the Next plugin stay in the app, because TypeScript resolves them relative to the file that declares them:

```json
{
  "extends": "@techletariats/commons/tsconfig",
  "compilerOptions": {
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```

### Types and hooks

```ts
import type {
  ColorScheme,
  ThemePreference,
  AsChildProps,
} from '@techletariats/commons/types';
```

`@techletariats/commons/hooks` has no hooks yet. A hook moves here once two projects need the same generic UI hook.

## Develop

Node 24.22.3 (`nvm use`) and pnpm 12 (`corepack enable`, or `npx -y pnpm@12.21.0`).

| Command                             | What it does                                                        |
| ----------------------------------- | ------------------------------------------------------------------- |
| `pnpm install`                      | Install                                                             |
| `pnpm storybook`                    | Storybook on http://localhost:6006                                  |
| `pnpm test`                         | Unit tests (jsdom) and every story in Chromium, with axe checks     |
| `pnpm lint` / `typecheck` / `build` | ESLint, `tsc`, and the package build into `dist/` (ESM and `.d.ts`) |
| `pnpm format` / `format:check`      | Prettier                                                            |
| `pnpm build-storybook`              | Static Storybook in `storybook-static/`                             |

The first `pnpm test` needs Chromium: `pnpm exec playwright install chromium`.

## Storybook on Vercel

`vercel.json` sets everything: install `pnpm install --frozen-lockfile`, build `pnpm build-storybook`, output `storybook-static`, no framework. Import the repo in Vercel and deploy; every pull request gets a preview.

## Release

Releases use [Changesets](https://changesets.dev). In a pull request that changes what the package ships:

```bash
pnpm changeset
```

Pick the bump (patch for fixes, minor for new components or tokens, major for anything that breaks an app) and write one line for the changelog. Commit the generated `.changeset/*.md` with the change.

When that pull request merges, the Release workflow opens (or updates) a **Version Packages** pull request that bumps the version and writes `CHANGELOG.md`. Merging that pull request publishes to npm with provenance, tags the release and creates a GitHub release. The workflow publishes with the `NPM_TOKEN` repository secret.

Docs-only and tooling changes don't need a changeset.
