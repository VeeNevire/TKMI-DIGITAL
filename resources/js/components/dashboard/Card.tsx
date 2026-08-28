import type { ReactNode } from 'react';

type CardProps = {
    children: ReactNode;
    className?: string;
    title?: string;
    badge?: string;
    tone?: 'surface' | 'cream' | 'sage';
};

const toneClass = {
    surface: 'bg-dashboard-surface',
    cream: 'bg-dashboard-surface-low',
    sage: 'bg-dashboard-surface-container',
};

export default function Card({
    children,
    className = '',
    title,
    badge,
    tone = 'surface',
}: CardProps) {
    return (
        <section
            className={`dashboard-clay rounded-[24px] p-5 sm:p-6 dark:bg-[#22271f] ${toneClass[tone]} ${className}`}
        >
            {(title || badge) && (
                <div className="mb-6 flex items-center justify-between gap-3">
                    {title && (
                        <h2 className="text-lg font-semibold text-dashboard-ink dark:text-white">
                            {title}
                        </h2>
                    )}
                    {badge && (
                        <span className="dashboard-clay-inset rounded-lg bg-dashboard-surface-low px-2.5 py-1.5 text-[10px] font-semibold tracking-wide text-dashboard-muted uppercase dark:bg-white/5 dark:text-white/70">
                            {badge}
                        </span>
                    )}
                </div>
            )}
            {children}
        </section>
    );
}
