import type { Meta, StoryObj } from '@storybook/react-vite';

const sizes = [
    'text-xs',
    'text-sm',
    'text-base',
    'text-lg',
    'text-xl',
    'text-2xl',
    'text-3xl',
    'text-4xl',
] as const;

const weights = [
    ['font-normal', 'Normal'],
    ['font-medium', 'Medium'],
    ['font-semibold', 'Semibold'],
    ['font-bold', 'Bold'],
] as const;

const meta = {
    title: 'Foundations/Typography',
    parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * `font-sans` is Geist (Latin and Vietnamese), falling back to system CJK
 * fonts for Chinese. Apps load Geist with next/font, which sets
 * `--font-geist-sans` and `--font-geist-mono`.
 */
export const Fonts: Story = {
    render: () => (
        <div className="grid max-w-3xl gap-6">
            <h1 className="font-heading text-2xl font-semibold">Fonts</h1>
            <section aria-labelledby="font-sans" className="grid gap-1">
                <h2 id="font-sans" className="text-sm font-medium">
                    <code className="font-mono">font-sans</code> and{' '}
                    <code className="font-mono">font-heading</code>
                </h2>
                <p className="font-sans text-lg">
                    Mutual aid, not charity. Ayuda mutua. Tương trợ lẫn nhau.
                    互助。
                </p>
            </section>
            <section aria-labelledby="font-mono" className="grid gap-1">
                <h2 id="font-mono" className="text-sm font-medium">
                    <code className="font-mono">font-mono</code>
                </h2>
                <p className="font-mono text-lg">
                    pnpm add @techletariats/commons
                </p>
            </section>
        </div>
    ),
};

/** Tailwind's default type scale and the weights in use. */
export const Scale: Story = {
    render: () => (
        <div className="grid max-w-3xl gap-6">
            <h1 className="text-2xl font-semibold">Type scale</h1>
            <ul className="grid gap-3">
                {sizes.map((size) => (
                    <li key={size} className="grid gap-0.5">
                        <code className="font-mono text-xs text-muted-foreground">
                            {size}
                        </code>
                        <span className={size}>Find mutual aid near you</span>
                    </li>
                ))}
            </ul>
            <h2 className="text-xl font-semibold">Weights</h2>
            <ul className="grid gap-2">
                {weights.map(([className, label]) => (
                    <li key={className} className={`text-lg ${className}`}>
                        {label}{' '}
                        <code className="font-mono text-sm">{className}</code>
                    </li>
                ))}
            </ul>
        </div>
    ),
};

export const ScaleDark: Story = { ...Scale, globals: { theme: 'dark' } };
