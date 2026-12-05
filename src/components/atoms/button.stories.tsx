import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent } from 'storybook/test';

import { Button } from './button';

const variants = [
    'default',
    'secondary',
    'outline',
    'ghost',
    'destructive',
    'link',
] as const;

function HeartIcon() {
    return (
        <svg
            aria-hidden
            data-icon="inline-start"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
    );
}

const meta = {
    title: 'Components/Atoms/Button',
    component: Button,
    args: { children: 'Request aid', onClick: fn() },
    argTypes: {
        variant: { control: 'select', options: variants },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'default', 'lg'],
        },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvas, args }) => {
        const button = canvas.getByRole('button', { name: 'Request aid' });
        await userEvent.click(button);
        await expect(args.onClick).toHaveBeenCalledOnce();
    },
};

export const Variants: Story = {
    render: (args) => (
        <div className="flex flex-wrap gap-2">
            {variants.map((variant) => (
                <Button key={variant} {...args} variant={variant}>
                    {variant}
                </Button>
            ))}
        </div>
    ),
};

export const VariantsDark: Story = {
    ...Variants,
    globals: { theme: 'dark' },
};

export const Sizes: Story = {
    render: (args) => (
        <div className="flex flex-wrap items-center gap-2">
            <Button {...args} size="xs" />
            <Button {...args} size="sm" />
            <Button {...args} size="default" />
            <Button {...args} size="lg" />
        </div>
    ),
};

export const WithIcon: Story = {
    render: (args) => (
        <Button {...args}>
            <HeartIcon />
            Volunteer
        </Button>
    ),
};

export const IconOnly: Story = {
    args: {
        size: 'icon',
        variant: 'outline',
        'aria-label': 'Save to favourites',
    },
    render: (args) => (
        <Button {...args}>
            <HeartIcon />
        </Button>
    ),
};

/** `asChild` renders the child, here a link, with the button's styles. */
export const AsLink: Story = {
    args: { asChild: true, variant: 'outline' },
    render: (args) => (
        <Button {...args}>
            <a href="#organizations">See organizations</a>
        </Button>
    ),
    play: async ({ canvas }) => {
        const link = canvas.getByRole('link', { name: 'See organizations' });
        await expect(link).toHaveAttribute('data-slot', 'button');
    },
};

export const Disabled: Story = {
    args: { disabled: true },
    play: async ({ canvas, args }) => {
        const button = canvas.getByRole('button');
        await expect(button).toBeDisabled();
        // Clicks anyway, past the pointer-events check, to prove nothing fires.
        await userEvent.click(button, { pointerEventsCheck: 0 });
        await expect(args.onClick).not.toHaveBeenCalled();
    },
};

/**
 * Keeps keyboard focus while a request runs (a disabled button drops focus
 * to the page). The handler must ignore presses while it's set.
 */
export const AriaDisabled: Story = {
    args: { 'aria-disabled': true, children: 'Saving' },
    play: async ({ canvas }) => {
        const button = canvas.getByRole('button', { name: 'Saving' });
        button.focus();
        await expect(button).toHaveFocus();
    },
};

/** Long labels, often translated ones, wrap instead of overflowing. */
export const LongLabel: Story = {
    args: {
        children: 'Ver todas las organizaciones cerca de Oakland, California',
    },
    render: (args) => (
        <div className="w-60">
            <Button {...args} />
        </div>
    ),
    play: async ({ canvas }) => {
        const button = canvas.getByRole('button');
        await expect(button.scrollWidth).toBeLessThanOrEqual(240);
    },
};
