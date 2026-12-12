import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/cn';

// نسخة shadcn/ui معدّلة على هويتنا: زرار واحد بمتغيّرات، والأيقونة على يمين النص
// لأن الاتجاه RTL (gap + flex بيمشوا مع اتجاه الصفحة).
const buttonVariants = cva(
    'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-extrabold transition-all duration-200 motion-safe:active:scale-[.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/35 disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'bg-accent-strong text-white shadow-[0_12px_26px_-10px_rgba(255,90,60,.75)] hover:bg-accent-pressed active:bg-accent-pressed',
                dark: 'bg-ink text-white shadow-soft hover:bg-ink-2',
                outline: 'border border-line bg-surface text-ink hover:bg-paper',
                ghost: 'text-ink hover:bg-ink/5',
                soft: 'bg-accent-soft text-accent-2 hover:bg-accent/15',
            },
            size: {
                default: 'h-12 px-5 text-[15px]',
                sm: 'h-9 rounded-xl px-3.5 text-[13px]',
                lg: 'h-[56px] rounded-[20px] px-6 text-[17px]',
                icon: 'h-11 w-11 rounded-full',
            },
        },
        defaultVariants: { variant: 'default', size: 'default' },
    },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
));
Button.displayName = 'Button';
