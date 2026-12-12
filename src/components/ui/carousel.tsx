import { createContext, useContext, type ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';

type Ctx = { viewportRef: (node: HTMLElement | null) => void; api?: EmblaCarouselType };
const CarouselCtx = createContext<Ctx | null>(null);

export function Carousel({ options, className, children }: {
    options?: EmblaOptionsType;
    className?: string;
    children: ReactNode;
}) {
    const [viewportRef, api] = useEmblaCarousel({ align: 'start', direction: 'rtl', containScroll: 'trimSnaps', ...options });
    return <CarouselCtx.Provider value={{ viewportRef, api }}>
        <div className={cn('relative', className)}>{children}</div>
    </CarouselCtx.Provider>;
}

export function CarouselContent({ className, children }: { className?: string; children: ReactNode }) {
    const ctx = useContext(CarouselCtx);
    return <div className="overflow-hidden" ref={ctx ? ctx.viewportRef : undefined}>
        <div className={cn('flex touch-pan-y items-stretch gap-3 pb-1', className)}>{children}</div>
    </div>;
}

export function CarouselItem({ className, children }: { className?: string; children: ReactNode }) {
    return <div className={cn('min-w-0 shrink-0 grow-0 basis-[82%]', className)}>{children}</div>;
}

export function CarouselNav() {
    const ctx = useContext(CarouselCtx);
    if (!ctx || !ctx.api) return null;
    return <div className="mt-2 flex items-center gap-2">
        <button type="button" aria-label="السابق" onClick={() => ctx.api?.scrollPrev()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:bg-paper active:scale-95">
            <ChevronRight className="h-4 w-4" />
        </button>
        <button type="button" aria-label="التالي" onClick={() => ctx.api?.scrollNext()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:bg-paper active:scale-95">
            <ChevronLeft className="h-4 w-4" />
        </button>
    </div>;
}
