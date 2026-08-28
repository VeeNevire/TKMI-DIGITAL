import { Link } from '@inertiajs/react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { Float } from '@/lib/animation';
import { cn } from '@/lib/utils';

type ClayTone = 'surface' | 'cream' | 'sage' | 'lime' | 'dark' | 'menu';

const tones: Record<ClayTone, string> = {
    surface: 'bg-clay-surface',
    cream: 'bg-clay-cream',
    sage: 'bg-clay-sage',
    lime: 'bg-brand-lime/55',
    dark: 'bg-brand-charcoal text-white',
    menu: 'clay-menu',
};

interface ClayCardProps {
    children: ReactNode;
    className?: string;
    tone?: ClayTone;
    lift?: boolean;
}

export function ClayCard({
    children,
    className,
    tone = 'surface',
    lift = true,
}: ClayCardProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            className={cn('clay-surface', tones[tone], className)}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            whileHover={
                lift && !shouldReduceMotion
                    ? { y: -5, scale: 1.005 }
                    : undefined
            }
        >
            {children}
        </motion.div>
    );
}

interface SectionHeadingProps {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    align?: 'left' | 'center';
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = 'left',
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                align === 'center' && 'mx-auto text-center',
                className,
            )}
        >
            <p className="text-xs font-bold tracking-[0.16em] text-clay-olive uppercase">
                {eyebrow}
            </p>
            <h2 className="mt-4 text-4xl leading-tight font-bold tracking-[0] text-brand-charcoal md:text-5xl">
                {title}
            </h2>
            {description && (
                <p className="mt-5 text-lg leading-8 text-clay-olive">
                    {description}
                </p>
            )}
        </div>
    );
}

interface ClayButtonProps {
    children: ReactNode;
    href: string;
    className?: string;
    variant?: 'primary' | 'secondary';
    inertia?: boolean;
}

export function ClayButton({
    children,
    href,
    className,
    variant = 'primary',
    inertia = false,
}: ClayButtonProps) {
    const shouldReduceMotion = useReducedMotion();
    const buttonClassName = cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-charcoal',
        variant === 'primary'
            ? 'clay-button bg-brand-charcoal text-white hover:bg-brand-charcoal/92'
            : 'clay-surface-sm bg-clay-surface text-brand-charcoal hover:bg-white',
        className,
    );
    const motionProps = shouldReduceMotion
        ? {}
        : { whileHover: { y: -3 }, whileTap: { scale: 0.98 } };

    if (inertia) {
        return (
            <motion.div {...motionProps}>
                <Link className={buttonClassName} href={href}>
                    {children}
                </Link>
            </motion.div>
        );
    }

    return (
        <motion.a className={buttonClassName} href={href} {...motionProps}>
            {children}
        </motion.a>
    );
}

interface ClayShapeProps {
    className?: string;
    shape?: 'sphere' | 'capsule' | 'cube' | 'ring';
    duration?: number;
}

const shapeClasses = {
    sphere: 'rounded-full bg-brand-lime',
    capsule: 'rounded-full bg-clay-sage',
    cube: 'rounded-[28%] bg-clay-cream rotate-12',
    ring: 'rounded-full border-[12px] border-clay-sage bg-transparent',
};

export function ClayShape({
    className,
    shape = 'sphere',
    duration = 7,
}: ClayShapeProps) {
    return (
        <Float className={className} duration={duration} y={[-5, 5]}>
            <div
                aria-hidden="true"
                className={cn(
                    'clay-surface-sm h-full w-full',
                    shapeClasses[shape],
                )}
            />
        </Float>
    );
}
