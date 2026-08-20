import { useState } from 'react';

type Variant = 'A' | 'B';

function getInitialVariant(): Variant {
    try {
        if (typeof window === 'undefined') return 'A';
        const url = new URL(window.location.href);
        const param = url.searchParams.get('variant');
        const stored = localStorage.getItem('site_variant');
        if (param === 'B' || stored === 'B') {
            return 'B';
        }
        return 'A';
    } catch {
        return 'A';
    }
}

export default function useVariant(): { variant: Variant; setVariant: (v: Variant) => void } {
    const [variant, setVariantState] = useState<Variant>(getInitialVariant);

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

