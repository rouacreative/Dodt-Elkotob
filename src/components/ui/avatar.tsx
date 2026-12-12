import { cn } from '../../lib/cn';

export function Avatar({ src, alt, className }: { src: string; alt: string; className?: string }) {
    return <img src={src} alt={alt} loading="lazy" className={cn('h-10 w-10 rounded-full object-cover ring-2 ring-surface', className)} />;
}
