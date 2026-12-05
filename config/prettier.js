// Shared Prettier config for Techletariats projects: 4 spaces, single quotes,
// semicolons, ES5 trailing commas, and Tailwind class sorting.
// Usage in a project's prettier.config.mjs:
//
//     import commons from '@techletariats/commons/prettier';
//
//     export default { ...commons, tailwindStylesheet: './src/app/globals.css' };

/** @type {import('prettier').Config} */
const config = {
    tabWidth: 4,
    useTabs: false,
    semi: true,
    singleQuote: true,
    trailingComma: 'es5',
    plugins: ['prettier-plugin-tailwindcss'],
    tailwindFunctions: ['cn', 'cva'],
    overrides: [
        {
            files: ['*.yml', '*.yaml', '*.md', '*.mdx'],
            options: { tabWidth: 2 },
        },
    ],
};

export default config;
