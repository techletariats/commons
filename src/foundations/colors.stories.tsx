import type { Meta, StoryObj } from '@storybook/react-vite';

import { TokenValue } from './token-value';

const groups = [
    {
        name: 'Surfaces and text',
        tokens: [
            'background',
            'foreground',
            'card',
            'card-foreground',
            'popover',
            'popover-foreground',
        ],
    },
    {
        name: 'Actions',
        tokens: [
            'primary',
            'primary-foreground',
            'secondary',
            'secondary-foreground',
            'accent',
            'accent-foreground',
            'muted',
            'muted-foreground',
            'destructive',
        ],
    },
    {
        name: 'Edges and focus',
        tokens: ['border', 'input', 'control', 'ring'],
    },
    {
        name: 'Charts',
        tokens: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'],
    },
    {
        name: 'Sidebar',
        tokens: [
            'sidebar',
            'sidebar-foreground',
            'sidebar-primary',
            'sidebar-primary-foreground',
            'sidebar-accent',
            'sidebar-accent-foreground',
            'sidebar-border',
            'sidebar-ring',
        ],
    },
];

function Palette({ scheme }: { scheme: 'light' | 'dark' }) {
    return (
        <section
            aria-labelledby={`palette-${scheme}`}
            className={`${scheme === 'dark' ? 'dark' : ''} rounded-xl border bg-background p-4 text-foreground`}
        >
            <h2 id={`palette-${scheme}`} className="text-lg font-semibold">
                {scheme === 'dark' ? 'Dark' : 'Light'}
            </h2>
            {groups.map((group) => (
                <div key={group.name} className="mt-4">
                    <h3 className="text-sm font-medium">{group.name}</h3>
                    <ul className="mt-2 grid gap-2">
                        {group.tokens.map((token) => (
                            <li key={token} className="flex items-center gap-3">
                                <span
                                    aria-hidden
                                    className="size-8 shrink-0 rounded-md border border-control"
                                    style={{ background: `var(--${token})` }}
                                />
                                <span className="grid min-w-0">
                                    <span className="text-sm">
                                        <code className="font-mono">{`bg-${token}`}</code>
                                    </span>
                                    <TokenValue name={`--${token}`} />
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}

const meta = {
    title: 'Foundations/Colors',
    parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Every colour token from `theme.css`, in both schemes. Use them as Tailwind
 * classes (`bg-primary`, `text-muted-foreground`, `border-control`). Controls
 * use `border-control` (at least 3:1); `border` is for decorative lines.
 */
export const Tokens: Story = {
    render: () => (
        <div className="grid gap-4 md:grid-cols-2">
            <h1 className="sr-only">Colours</h1>
            <Palette scheme="light" />
            <Palette scheme="dark" />
        </div>
    ),
};
