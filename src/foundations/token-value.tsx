import { useEffect, useRef, useState } from 'react';

/** Shows a CSS custom property's value as resolved where it's rendered (light or dark). */
export function TokenValue({ name }: { name: string }) {
    const ref = useRef<HTMLElement>(null);
    const [value, setValue] = useState('');

    useEffect(() => {
        if (ref.current) {
            setValue(
                getComputedStyle(ref.current).getPropertyValue(name).trim()
            );
        }
    }, [name]);

    return (
        <code ref={ref} className="font-mono text-xs text-muted-foreground">
            {value}
        </code>
    );
}
