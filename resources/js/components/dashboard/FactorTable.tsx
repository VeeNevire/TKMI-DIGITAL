import { factors as mockFactors } from './dashboardData';

function scoreColor(score: number) {
    if (score <= 1.25) {
        return 'bg-dashboard-accent text-[#3b4d00]';
    }

    if (score <= 1.5) {
        return 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300';
    }

    return 'bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300';
}

type FactorItem = { key: string; label: string; score: number; weight: number };

export default function FactorTable({ items }: { items?: FactorItem[] }) {
    const factors = items?.length ? items : mockFactors;

    return (
        <table className="w-full text-sm">
            <thead>
                <tr className="text-left text-[10px] tracking-[0.14em] text-dashboard-muted uppercase dark:text-white/55">
                    <th className="pb-3 font-semibold">Faktor</th>
                    <th className="w-16 pb-3 font-semibold">Skor</th>
                    <th className="w-20 pb-3 text-right font-semibold">
                        Bobot
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-dashboard-outline/40 dark:divide-white/10">
                {factors.map((factor) => (
                    <tr
                        className="transition-colors hover:bg-white/30 dark:hover:bg-white/[0.025]"
                        key={factor.key}
                    >
                        <td className="py-4 pr-4 text-xs font-semibold text-dashboard-ink dark:text-white">
                            {factor.label}
                        </td>
                        <td className="py-4">
                            <span
                                className={`dashboard-clay-inset inline-block rounded-lg px-2 py-1 font-mono text-[10px] font-bold tabular-nums ${scoreColor(factor.score)}`}
                            >
                                {factor.score.toFixed(2)}
                            </span>
                        </td>
                        <td className="py-4 text-right">
                            <span className="font-mono text-xs font-semibold text-dashboard-muted tabular-nums dark:text-white/70">
                                {factor.weight}%
                            </span>
                            <span className="mt-1.5 ml-auto block h-1 w-14 overflow-hidden rounded-full bg-dashboard-surface-highest dark:bg-white/10">
                                <span
                                    className="block h-full bg-dashboard-accent"
                                    style={{ width: `${factor.weight}%` }}
                                />
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
