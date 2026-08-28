import { Head } from '@inertiajs/react';

import {
    Activity,
    ArrowDown,
    ArrowRight,
    ArrowUp,
    ShieldCheck,
} from 'lucide-react';

import Card from '@/components/dashboard/Card';
import {
    alerts,
    compositeScore,
    kpis,
} from '@/components/dashboard/dashboardData';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import FactorTable from '@/components/dashboard/FactorTable';
import GaugeChart from '@/components/dashboard/GaugeChart';
import KpiCard from '@/components/dashboard/KpiCard';
import RiskBreakdown from '@/components/dashboard/RiskBreakdown';
import TrendChart from '@/components/dashboard/TrendChart';
import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

const alertColor = {
    'On Track':
        'bg-dashboard-surface-container text-[#47502f] dark:bg-dashboard-accent/10 dark:text-dashboard-accent',
    Overdue:
        'border-red-200 bg-red-50 text-red-800 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300',
    Completed:
        'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300',
};

type DashboardProps = {
    dashboard?: {
        assessment?: { id: number; status: string; period_name?: string; score: number | null; rating: string | null } | null;
        risks?: { code: string; name: string; score: number | null }[];
    };
};

export default function Dashboard({ dashboard }: DashboardProps) {
    const openAlerts = alerts.filter((alert) => alert.status !== 'Completed');
    const liveScore = dashboard?.assessment?.score ?? compositeScore.value;
    const liveRating = dashboard?.assessment?.rating ?? compositeScore.rating;
    const liveRisks = dashboard?.risks?.map((risk) => ({ key: risk.code, label: risk.name, score: Number(risk.score ?? 0) }));

    return (
        <>
            <Head title="Dashboard" />
            <DashboardLayout
                subtitle="Investment Manager Health · Updated 19 Aug 2026, 09:42 WIB"
                title="Executive TKMI Dashboard"
            >
                <StaggerGroup
                    className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
                    delayChildren={0.15}
                    staggerDelay={0.07}
                >
                    <StaggerItem>
                        <div className="dashboard-clay flex h-[148px] flex-col justify-between rounded-[24px] bg-dashboard-accent p-6 transition-transform duration-300 hover:-translate-y-1">
                            <div className="flex items-start justify-between gap-4 text-[#3b4d00]">
                                <span className="text-sm">
                                    TKMI Composite Score
                                </span>
                                <ShieldCheck className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-mono text-3xl font-semibold tracking-[-0.02em] text-[#161f00] tabular-nums">
                                    {liveScore.toFixed(4)}
                                </div>
                                <div className="mt-1 text-[11px] font-medium text-[#3b4d00]">
                                    {liveRating} · {dashboard?.assessment?.status ?? compositeScore.status}
                                </div>
                            </div>
                        </div>
                    </StaggerItem>
                    {kpis.map(({ key, ...kpi }, index) => (
                        <StaggerItem key={key}>
                            <KpiCard
                                {...kpi}
                                tone={
                                    index === 0
                                        ? 'sage'
                                        : index === 1
                                          ? 'cream'
                                          : 'surface'
                                }
                            />
                        </StaggerItem>
                    ))}
                </StaggerGroup>

                <div className="mt-6 grid gap-6 xl:grid-cols-12">
                    <Reveal className="xl:col-span-4" duration={0.45} y={12}>
                        <Card
                            className="h-full"
                            title="Composite score"
                            tone="sage"
                        >
                            <GaugeChart score={liveScore} />
                        </Card>
                    </Reveal>
                    <Reveal
                        className="xl:col-span-4"
                        delay={0.06}
                        duration={0.45}
                        y={12}
                    >
                        <Card
                            className="h-full"
                            title="Risk Exposure Ranking"
                            tone="cream"
                        >
                            <RiskBreakdown items={liveRisks} />
                        </Card>
                    </Reveal>

                    <Reveal
                        className="xl:col-span-4"
                        delay={0.12}
                        duration={0.45}
                        y={12}
                    >
                        <Card className="h-full" title="Factor Breakdown">
                            <FactorTable />
                        </Card>
                    </Reveal>
                </div>

                <div className="mt-6 grid gap-6 xl:grid-cols-12">
                    <Reveal className="xl:col-span-6" duration={0.45} y={12}>
                        <Card
                            badge="Q3 2025 – Q3 2026"
                            className="h-full"
                            title="Composite Score Trend"
                            tone="cream"
                        >
                            <TrendChart />
                        </Card>
                    </Reveal>
                    <Reveal
                        className="xl:col-span-6"
                        delay={0.06}
                        duration={0.45}
                        y={12}
                    >
                        <Card
                            badge={`${openAlerts.length} OPEN`}
                            className="h-full"
                            title="Action Plan Register"
                            tone="sage"
                        >
                            <div className="space-y-2">
                                {alerts.map((alert) => (
                                    <div
                                        className="dashboard-clay-inset group flex items-center justify-between gap-3 rounded-2xl bg-dashboard-surface-low/65 p-3 transition-transform hover:-translate-y-0.5 dark:bg-black/10"
                                        key={alert.key}
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="dashboard-clay flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-dashboard-surface dark:bg-white/5">
                                                {alert.status === 'Overdue' ? (
                                                    <ArrowDown className="h-4 w-4 text-red-700 dark:text-red-400" />
                                                ) : alert.status ===
                                                  'Completed' ? (
                                                    <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                                                ) : (
                                                    <ArrowUp className="h-4 w-4 text-[#4f6600] dark:text-dashboard-accent" />
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-dashboard-ink dark:text-white">
                                                    {alert.title}
                                                </p>
                                                <p className="mt-0.5 font-mono text-[11px] text-dashboard-muted dark:text-white/55">
                                                    {alert.due}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2">
                                            <span
                                                className={`hidden rounded-sm border px-2 py-1 text-[10px] font-bold tracking-wide uppercase sm:inline-flex ${alertColor[alert.status]}`}
                                            >
                                                {alert.status}
                                            </span>
                                            <button
                                                aria-label={`Lihat ${alert.title}`}
                                                className="flex h-8 w-8 items-center justify-center rounded-sm text-dashboard-muted transition-colors group-hover:text-dashboard-ink hover:bg-white dark:text-white/50 dark:group-hover:text-white dark:hover:bg-white/10"
                                                type="button"
                                            >
                                                <ArrowRight className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                <div className="flex items-center justify-between border-t border-dashboard-outline/30 pt-4 text-xs text-dashboard-muted dark:border-white/10 dark:text-white/55">
                                    <span className="flex items-center gap-2">
                                        <Activity className="h-4 w-4" />
                                        {openAlerts.length} action plan aktif
                                    </span>
                                    <span>Q3 2026</span>
                                </div>
                            </div>
                        </Card>
                    </Reveal>
                </div>
            </DashboardLayout>
        </>
    );
}
