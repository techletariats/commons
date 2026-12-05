// Shared ESLint flat config for Techletariats projects (Next 16, React 19, TypeScript).
// Usage in a project's eslint.config.mjs:
//
//     import { defineConfig, globalIgnores } from 'eslint/config';
//     import commons from '@techletariats/commons/eslint';
//
//     export default defineConfig([...commons, globalIgnores(['src/generated/**'])]);
import { globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

/** @type {import('eslint').Linter.Config[]} */
const config = [
    ...nextVitals,
    ...nextTs,
    // Turns off ESLint rules that conflict with Prettier; Prettier owns formatting.
    prettier,
    globalIgnores([
        '.next/**',
        'out/**',
        'build/**',
        'dist/**',
        'coverage/**',
        'storybook-static/**',
        'next-env.d.ts',
    ]),
];

export default config;
