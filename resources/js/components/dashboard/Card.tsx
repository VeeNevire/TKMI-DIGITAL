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
            className={`rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:border-gray-800 dark:bg-gray-900 dark:shadow-none ${className}`}
        >
            {(title || badge) && (
                <div className="mb-4 flex items-center justify-between gap-3">
                    {title && (
                        <h2 className="font-jakarta text-lg font-bold text-gray-900 dark:text-white">
                            {title}
                        </h2>
                    )}
                    {badge && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                            {badge}
                        </span>
                    )}
                </div>
            )}
            {children}
        </section>
    );
}