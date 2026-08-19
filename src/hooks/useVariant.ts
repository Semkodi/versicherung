import { useState } from 'react';

type Variant = 'A' | 'B';

export default function useVariant(): { variant: Variant; setVariant: (v: Variant) => void } {
    const [variant, setVariantState] = useState<Variant>(() => {
        if (typeof window === 'undefined') return 'A';
        try {
            const url = new URL(window.location.href);
            const param = url.searchParams.get('variant');
            const stored = localStorage.getItem('site_variant');
            return (param === 'B' || stored === 'B') ? 'B' : 'A';
        } catch {
            return 'A';
        }
    });

    const setVariant = (v: Variant) => {
        try {
            localStorage.setItem('site_variant', v);
        } catch {
            /* ignore */
        }
        setVariantState(v);
    };

    return { variant, setVariant };
}

