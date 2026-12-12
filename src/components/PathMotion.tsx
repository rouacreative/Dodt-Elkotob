import type { ReactNode } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';

const easing = [0.22, 1, 0.36, 1] as const;

export function PathMotion({ children, className }: { children: ReactNode; className?: string }) {
    const reduce = useReducedMotion();
    return <LazyMotion features={domAnimation} strict>
        <m.div data-path-motion className={className} initial={reduce ? false : { opacity: 0.88 }} animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.16, ease: easing }}>{children}</m.div>
    </LazyMotion>;
}

// Keep content readable and keyboard-reachable even before its reveal.
export function Reveal({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
    const reduce = useReducedMotion();
    return <m.div className={className} initial={reduce ? false : { opacity: 0.75, y: 7 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduce ? 0 : 0.19, delay: reduce ? 0 : Math.min(index, 3) * 0.02, ease: easing }}>
        {children}
    </m.div>;
}
