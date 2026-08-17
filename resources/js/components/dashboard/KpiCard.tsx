import { Counter } from '@/lib/animation';

import type { Kpi } from './dashboardData';

const deltaColor = {
    up: 'text-red-600 dark:text-red-400',
    down: 'text-green-600 dark:text-green-400',
    neutral: 'text-gray-500 dark:text-gray-400',
};

export default function KpiCard({
    label,
    value,
    decimals,
    delta,
    deltaType = 'neutral',
    note,
}: Kpi) {
    return (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:border-gray-800 dark:bg-gray-900 dark:shadow-none">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {label}
            </p>
            <p className="font-jakarta mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                <Counter value={value} decimals={decimals} duration={1.2} />
            </p>
            <div className="mt-2 flex items-center gap-2">
                {delta && (
                    <span
                        className={`rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold dark:bg-gray-800 ${deltaColor[deltaType]}`}
                    >
                        {delta}
                    </span>
                )}
                <span className="text-xs text-gray-500 dark:text-gray-400">
                    {note}
                </span>
            </div>
        </div>
    );
}