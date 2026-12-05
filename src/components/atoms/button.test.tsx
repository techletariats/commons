import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button, buttonVariants } from './button';

describe('Button', () => {
    it('renders a button with its label and default variant', () => {
        render(<Button>Request aid</Button>);
        const button = screen.getByRole('button', { name: 'Request aid' });
        expect(button).toHaveAttribute('data-slot', 'button');
        expect(button).toHaveAttribute('data-variant', 'default');
        expect(button).toHaveAttribute('data-size', 'default');
        expect(button).toHaveClass('bg-primary', 'min-h-8');
    });

    it('calls onClick when pressed with a mouse or the keyboard', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(<Button onClick={onClick}>Join</Button>);
        await user.click(screen.getByRole('button'));
        await user.keyboard('{Enter}');
        expect(onClick).toHaveBeenCalledTimes(2);
    });

    it('does not call onClick when disabled', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(
            <Button disabled onClick={onClick}>
                Join
            </Button>
        );
        await user.click(screen.getByRole('button'));
        expect(onClick).not.toHaveBeenCalled();
    });

    it('applies variant and size classes', () => {
        render(
            <Button variant="outline" size="lg">
                Leave
            </Button>
        );
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('data-variant', 'outline');
        expect(button).toHaveClass('border-control', 'min-h-9');
    });

    it('lets className override conflicting classes', () => {
        render(<Button className="rounded-none capitalize">Join</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('rounded-none', 'capitalize');
        expect(button).not.toHaveClass('rounded-lg');
    });

    it('renders its child instead of a button with asChild', () => {
        render(
            <Button asChild variant="link">
                <a href="/find">Find organizations</a>
            </Button>
        );
        const link = screen.getByRole('link', { name: 'Find organizations' });
        expect(link).toHaveAttribute('href', '/find');
        expect(link).toHaveClass('underline');
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('keeps long labels wrapping (no nowrap, no fixed height)', () => {
        const classes = buttonVariants();
        expect(classes).toContain('max-w-full');
        expect(classes).not.toContain('whitespace-nowrap');
        expect(classes).not.toMatch(/(^|\s)h-\d/);
    });
});
