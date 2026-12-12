import type { HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

const badgeVariants = cva(
    'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-extrabold leading-none',
    {
        variants: {
            variant: {
                default: 'border-transparent bg-ink text-white',
                accent: 'border-transparent bg-accent-strong text-white',
                soft: 'border-transparent bg-accent-soft text-accent-2',
                glass: 'border-white/25 bg-white/15 text-white backdrop-blur-md',
                outline: 'border-line bg-surface text-ink',
                ok: 'border-transparent bg-ok/10 text-ok',
            },
        },
        defaultVariants: { variant: 'default' },
    },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
    return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
