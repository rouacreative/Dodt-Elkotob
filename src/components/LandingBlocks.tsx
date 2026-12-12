import type { ReactNode } from 'react';
import { Card } from './ui/card';
import { Reveal } from './PathMotion';

// Adapted from GooseUI Hero Classic, Features Grid and Card (MIT).
// Upstream: goosen-x/gooseui @ 04221b0; see licenses/gooseui-MIT.txt.
export function LandingHero({ children, preview, summary }: { children: ReactNode; preview: ReactNode; summary: ReactNode }) {
    return <section className="relative overflow-hidden px-4 pb-1 pt-3">
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -start-20 top-44 h-56 w-56 rounded-full bg-[#FFE0B2]/45 blur-3xl" />
        <div className="relative grid items-center gap-6 sm:grid-cols-2 sm:gap-x-4">
            <div className="min-w-0">{children}</div>
            <Card data-slot="card" className="relative flex min-w-0 flex-col overflow-hidden rounded-[22px] shadow-lift">{preview}</Card>
            <div className="sm:col-span-2">{summary}</div>
        </div>
    </section>;
}

export function LandingFeatures({ heading, features }: {
    heading: ReactNode;
    features: { t: string; b: string; icon: ReactNode }[];
}) {
    return <section className="mt-6 px-4">
        {heading}
        <div className="grid grid-cols-2 gap-3">
            {features.map(({ t, b, icon }, index) => <Reveal key={t} index={index}>
                <Card className="h-full rounded-[22px] px-3.5 py-3.5">
                    <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent-soft text-accent-2">{icon}</span>
                    <h3 className="mt-2 text-[14px] font-extrabold leading-tight text-ink">{t}</h3>
                    <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-muted">{b}</p>
                </Card>
            </Reveal>)}
        </div>
    </section>;
}
