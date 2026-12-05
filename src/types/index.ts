// Generic, project-agnostic types. Domain types (organizations, profiles,
// users) stay in each project.

/** The colour scheme a page is rendered in. `dark` is the `.dark` class on `<html>`. */
export type ColorScheme = 'light' | 'dark';

/** A person's theme choice, as next-themes stores it: a scheme, or follow the system. */
export type ThemePreference = ColorScheme | 'system';

/** Props for components that can render their child instead of their own element. */
export interface AsChildProps {
    /** Render the single child (a link, say) with this component's styles instead of its own element. */
    asChild?: boolean;
}
