import { defineConfig } from 'eslint/config';
import storybook from 'eslint-plugin-storybook';

import commons from './config/eslint.js';

// Lints this repo with the same config it publishes as @techletariats/commons/eslint.
export default defineConfig([
    ...commons,
    ...storybook.configs['flat/recommended'],
    {
        // A library has no pages/ directory and no next/link.
        rules: { '@next/next/no-html-link-for-pages': 'off' },
    },
]);
