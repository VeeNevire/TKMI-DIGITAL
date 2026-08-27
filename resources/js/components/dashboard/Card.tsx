import type { ReactNode } from 'react';

type CardProps = {
    children: ReactNode;
    className?: string;
    title?: string;
    badge?: string;
};

export default function Card({
    children,
    className = '',
    title,
    badge,
}: CardProps) {
    return (
        <section
            className={`rounded-lg border border-dashboard-outline/30 bg-white p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-white/[0.045] ${className}`}
        >
            {(title || badge) && (
                <div className="mb-6 flex items-center justify-between gap-3">
                    {title && (
                        <h2 className="text-lg font-semibold text-dashboard-ink dark:text-white">
                            {title}
                        </h2>
                    )}
                    {badge && (
                        <span className="rounded-sm bg-dashboard-surface-low px-2 py-1 text-[10px] font-semibold tracking-wide text-dashboard-muted uppercase dark:bg-white/10 dark:text-white/70">
                            {badge}
                        </span>
                    )}
                </div>
            )}
            {children}
        </section>
    );
}
