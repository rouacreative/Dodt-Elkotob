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
        <div className={cn('flex touch-pan-y items-start gap-3 pb-2', className)}>{children}</div>
    </div>;
}

export function CarouselItem({ className, children }: { className?: string; children: ReactNode }) {
    return <div className={cn('min-w-0 shrink-0 grow-0 basis-[82%]', className)}>{children}</div>;
}

export function CarouselNav({ placement = 'overlay' }: { placement?: 'overlay' | 'below' } = {}) {
    const ctx = useContext(CarouselCtx);
    if (!ctx || !ctx.api) return null;
    // الأسهم فوق السلايدر نفسه — مش بلوك تحته، عشان مفيش فراغ بين الأقسام
    return <div className={placement === 'below' ? 'mt-2 flex items-center justify-center gap-3' : 'pointer-events-none absolute inset-y-0 -inset-x-1 flex items-center justify-between'}>
        <button type="button" aria-label="السابق" onClick={() => ctx.api?.scrollPrev()}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full text-ink motion-safe:transition motion-safe:active:scale-95">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface/95 shadow-soft"><ChevronRight className="h-4 w-4" /></span>
        </button>
        <button type="button" aria-label="التالي" onClick={() => ctx.api?.scrollNext()}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full text-ink motion-safe:transition motion-safe:active:scale-95">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface/95 shadow-soft"><ChevronLeft className="h-4 w-4" /></span>
        </button>
    </div>;
}
