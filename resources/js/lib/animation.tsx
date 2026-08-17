'use client';

import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
} from 'motion/react';
import type { Variants } from 'motion/react';
import {
    Children,
    cloneElement,
    isValidElement,
    useEffect,
    useRef,
    useState,
} from 'react';
import type { ReactElement, ReactNode } from 'react';

export const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    duration?: number;
    viewportMargin?: string;
}

export function Reveal({
    children,
    className = '',
    delay = 0,
    y = 24,
    duration = 0.6,
    viewportMargin = '-80px',
}: RevealProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: viewportMargin }}
            transition={{ duration, ease: EASE, delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface StaggerGroupProps {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
    delayChildren?: number;
}

export function StaggerGroup({
    children,
    className = '',
    staggerDelay = 0.08,
    delayChildren = 0.1,
}: StaggerGroupProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: staggerDelay,
                delayChildren,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: EASE },
        },
    };

    return (
        <motion.div
            className={className}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
        >
            {Children.map(children, (child) =>
                isValidElement(child)
                    ? cloneElement(child as ReactElement<StaggerItemProps>, {
                          variants: itemVariants,
                      })
                    : child,
            )}
        </motion.div>
    );
}

interface StaggerItemProps {
    children: ReactNode;
    className?: string;
    variants?: Variants;
}

export function StaggerItem({
    children,
    className = '',
    variants,
}: StaggerItemProps) {
    return (
        <motion.div className={className} variants={variants}>
            {children}
        </motion.div>
    );
}

interface CounterProps {
    value: number;
    className?: string;
    duration?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    delay?: number;
}

export function Counter({
    value,
    className = '',
    duration = 1.2,
    decimals = 0,
    prefix = '',
    suffix = '',
    delay = 0,
}: CounterProps) {
    const shouldReduceMotion = useReducedMotion();
    const count = useMotionValue(0);
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    const [display, setDisplay] = useState('0');

    useEffect(() => {
        if (shouldReduceMotion || !inView) {
            return;
        }

        const controls = animate(count, value, {
            duration,
            ease: EASE,
            delay,
            onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
        });

        return () => controls.stop();
    }, [inView, value, shouldReduceMotion, count, duration, decimals, delay]);

    const text = shouldReduceMotion ? value.toFixed(decimals) : display;

    return (
        <span ref={ref} className={className}>
            {prefix}
            {text}
            {suffix}
        </span>
    );
}

interface FloatProps {
    children: ReactNode;
    className?: string;
    y?: [number, number];
    duration?: number;
}

export function Float({
    children,
    className = '',
    y = [-6, 6],
    duration = 3,
}: FloatProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            animate={{ y }}
            transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut',
                repeatType: 'reverse',
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface RotateProps {
    children: ReactNode;
    className?: string;
    duration?: number;
    degrees?: number;
}

export function Rotate({
    children,
    className = '',
    duration = 20,
    degrees = 360,
}: RotateProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            animate={{ rotate: degrees }}
            transition={{ duration, repeat: Infinity, ease: 'linear' }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface PathDrawProps {
    pathLength: number;
    className?: string;
    delay?: number;
    duration?: number;
    d?: string;
}

export function PathDraw({
    pathLength,
    className = '',
    delay = 0,
    duration = 1.2,
    d,
}: PathDrawProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <path className={className} d={d} />;
    }

    return (
        <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength }}
            transition={{ duration, ease: EASE, delay }}
            className={className}
            d={d}
        />
    );
}

interface BounceProps {
    children: ReactNode;
    className?: string;
    y?: [number, number];
    duration?: number;
}

export function Bounce({
    children,
    className = '',
    y = [-4, 4],
    duration = 1.5,
}: BounceProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            animate={{ y }}
            transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut',
                repeatType: 'reverse',
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
