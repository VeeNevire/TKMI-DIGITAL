import type { Kpi } from './dashboardData';

const deltaColor = {
    up: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400',
    down: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
    neutral:
        'bg-dashboard-surface-low text-dashboard-muted dark:bg-white/10 dark:text-white/60',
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
        <div className="flex h-[140px] min-w-0 flex-col justify-between rounded-lg border border-dashboard-outline/30 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-white/[0.045]">
            <p className="text-sm text-dashboard-muted dark:text-white/60">
                {label}
            </p>
            <div>
                <p className="font-mono text-3xl font-semibold tracking-[-0.02em] text-dashboard-ink tabular-nums dark:text-white">
                    {value.toFixed(decimals)}
                </p>
                <div className="mt-2 flex min-w-0 items-center gap-2">
                    {delta && (
                        <span
                            className={`rounded-sm px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${deltaColor[deltaType]}`}
                        >
                            {delta}
                        </span>
                    )}
                    <span className="truncate text-[11px] text-dashboard-muted dark:text-white/55">
                        {note}
                    </span>
                </div>
            </div>
        </div>
    );
}
