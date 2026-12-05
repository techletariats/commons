import type { Meta, StoryObj } from '@storybook/react-vite';

// Full class names so Tailwind finds them. Values mirror theme.css.
const radii = [
    ['rounded-sm', 'calc(var(--radius) * 0.6)'],
    ['rounded-md', 'calc(var(--radius) * 0.8)'],
    ['rounded-lg', 'var(--radius)'],
    ['rounded-xl', 'calc(var(--radius) * 1.4)'],
    ['rounded-2xl', 'calc(var(--radius) * 1.8)'],
    ['rounded-3xl', 'calc(var(--radius) * 2.2)'],
    ['rounded-4xl', 'calc(var(--radius) * 2.6)'],
] as const;

const meta = {
    title: 'Foundations/Radius',
    parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every radius derives from `--radius` (0.625rem). Buttons and inputs use `rounded-lg`. */
export const Scale: Story = {
    render: () => (
        <div className="grid gap-4">
            <h1 className="text-2xl font-semibold">Radius</h1>
            <ul className="flex flex-wrap gap-6">
                {radii.map(([className, value]) => (
                    <li
                        key={className}
                        className="grid justify-items-center gap-1"
                    >
                        <span
                            aria-hidden
                            className={`size-16 border border-control bg-muted ${className}`}
                        />
                        <code className="font-mono text-sm">{className}</code>
                        <code className="font-mono text-xs text-muted-foreground">
                            {value}
                        </code>
                    </li>
                ))}
            </ul>
        </div>
    ),
};
