import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './preview.css';

import type { Decorator, Preview } from '@storybook/react-vite';
import { useEffect, type ReactNode } from 'react';

import type { ColorScheme } from '../src/types';

function ThemeRoot({
    theme,
    fullscreen,
    children,
}: {
    theme: ColorScheme;
    fullscreen: boolean;
    children: ReactNode;
}) {
    useEffect(() => {
        // On <html>, like next-themes, so portaled content gets the theme too.
        const html = document.documentElement;
        html.classList.toggle('dark', theme === 'dark');
        html.classList.add('antialiased');
        html.lang = 'en';
    }, [theme]);

    return (
        <div
            className={`min-h-screen bg-background text-foreground ${fullscreen ? '' : 'p-4'}`}
        >
            {children}
        </div>
    );
}

const withTheme: Decorator = (Story, context) => (
    <ThemeRoot
        theme={(context.globals.theme ?? 'light') as ColorScheme}
        fullscreen={context.parameters.layout === 'fullscreen'}
    >
        <Story />
    </ThemeRoot>
);

const preview: Preview = {
    decorators: [withTheme],
    globalTypes: {
        theme: {
            description: 'Theme',
            toolbar: {
                title: 'Theme',
                icon: 'contrast',
                items: [
                    { value: 'light', title: 'Light', icon: 'sun' },
                    { value: 'dark', title: 'Dark', icon: 'moon' },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: { theme: 'light' },
    parameters: {
        options: {
            storySort: {
                order: ['Foundations', 'Components', ['Atoms', 'Molecules']],
            },
        },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        // Accessibility violations (axe, WCAG 2.2 AA) fail `pnpm test` and CI.
        a11y: {
            test: 'error',
            options: {
                runOnly: {
                    type: 'tag',
                    values: [
                        'wcag2a',
                        'wcag2aa',
                        'wcag21a',
                        'wcag21aa',
                        'wcag22aa',
                        'best-practice',
                    ],
                },
            },
        },
    },
};

export default preview;
