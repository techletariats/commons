import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';

const config: StorybookConfig = {
    stories: ['../src/**/*.stories.@(ts|tsx)'],
    addons: [
        '@storybook/addon-docs',
        '@storybook/addon-a11y',
        '@storybook/addon-vitest',
    ],
    framework: '@storybook/react-vite',
    core: { disableTelemetry: true },
    typescript: { reactDocgen: 'react-docgen-typescript' },
    // Compiles preview.css (Tailwind + theme.css) the way a consuming app would.
    viteFinal: async (viteConfig) => {
        viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()];
        return viteConfig;
    },
};

export default config;
