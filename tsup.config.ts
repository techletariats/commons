import { copyFile } from 'node:fs/promises';

import { defineConfig } from 'tsup';

export default defineConfig({
    entry: {
        index: 'src/index.ts',
        'hooks/index': 'src/hooks/index.ts',
        'types/index': 'src/types/index.ts',
    },
    format: ['esm'],
    target: 'es2022',
    dts: true,
    sourcemap: true,
    clean: true,
    // Each component stays its own module so apps only ship what they import.
    splitting: true,
    treeshake: true,
    tsconfig: 'tsconfig.build.json',
    // theme.css holds Tailwind directives (@theme, @apply) that the app's own
    // Tailwind build must process, so it ships as-is.
    onSuccess: async () => {
        await copyFile('src/theme.css', 'dist/theme.css');
    },
});
