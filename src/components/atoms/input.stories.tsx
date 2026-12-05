import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';

import { Input } from './input';

const meta = {
    title: 'Components/Atoms/Input',
    component: Input,
    args: { 'aria-label': 'Email', type: 'email' },
    decorators: [
        (Story) => (
            <div className="max-w-sm">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLabel: Story = {
    args: { 'aria-label': undefined, id: 'email', name: 'email' },
    render: (args) => (
        <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium">
                Email
            </label>
            <Input {...args} />
        </div>
    ),
    play: async ({ canvas }) => {
        const input = canvas.getByLabelText('Email');
        await userEvent.type(input, 'ana@example.org');
        await expect(input).toHaveValue('ana@example.org');
    },
};

export const WithLabelDark: Story = {
    ...WithLabel,
    play: undefined,
    globals: { theme: 'dark' },
};

export const Placeholder: Story = {
    args: { placeholder: 'ana@example.org' },
};

/** Errors are linked to the field and announced. */
export const Invalid: Story = {
    args: {
        'aria-label': undefined,
        id: 'phone',
        type: 'tel',
        defaultValue: '555',
        'aria-invalid': true,
        'aria-describedby': 'phone-error',
    },
    render: (args) => (
        <div className="grid gap-2">
            <label htmlFor="phone" className="text-sm font-medium">
                Phone
            </label>
            <Input {...args} />
            <p
                id="phone-error"
                role="alert"
                className="text-sm text-destructive"
            >
                Enter a 10-digit phone number, like 510 555 0123.
            </p>
        </div>
    ),
    play: async ({ canvas }) => {
        const input = canvas.getByLabelText('Phone');
        await expect(input).toHaveAccessibleDescription(
            'Enter a 10-digit phone number, like 510 555 0123.'
        );
    },
};

export const Disabled: Story = {
    args: { disabled: true, defaultValue: 'ana@example.org' },
};

export const File: Story = {
    args: { type: 'file', 'aria-label': 'Photo' },
};
