import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Input } from './input';

describe('Input', () => {
    it('is named by its label and accepts typing', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(
            <>
                <label htmlFor="city">City</label>
                <Input id="city" onChange={onChange} />
            </>
        );
        const input = screen.getByRole('textbox', { name: 'City' });
        await user.type(input, 'Oakland');
        expect(input).toHaveValue('Oakland');
        expect(onChange).toHaveBeenCalledTimes(7);
    });

    it('uses the control colour for its edge (WCAG 1.4.11)', () => {
        render(<Input aria-label="Name" />);
        const input = screen.getByRole('textbox');
        expect(input).toHaveAttribute('data-slot', 'input');
        expect(input).toHaveClass('border-control');
    });

    it('passes type, aria and extra classes through', () => {
        render(
            <Input
                aria-label="Email"
                type="email"
                aria-invalid
                className="max-w-xs"
            />
        );
        const input = screen.getByRole('textbox', { name: 'Email' });
        expect(input).toHaveAttribute('type', 'email');
        expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(input).toHaveClass('max-w-xs', 'w-full');
    });

    it('cannot be edited when disabled', async () => {
        const user = userEvent.setup();
        render(<Input aria-label="Name" disabled />);
        const input = screen.getByRole('textbox');
        await user.type(input, 'Ana');
        expect(input).toHaveValue('');
        expect(input).toBeDisabled();
    });
});
