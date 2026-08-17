import { Head } from '@inertiajs/react';

import Card from '@/components/dashboard/Card';
import { alerts, kpis } from '@/components/dashboard/dashboardData';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import FactorTable from '@/components/dashboard/FactorTable';
import GaugeChart from '@/components/dashboard/GaugeChart';
import KpiCard from '@/components/dashboard/KpiCard';
import RiskBreakdown from '@/components/dashboard/RiskBreakdown';
import TrendChart from '@/components/dashboard/TrendChart';
import { Reveal } from '@/lib/animation';

const alertColor = {
    'On Track':
        'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
    Overdue: 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400',
    Completed:
        'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',
};

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <DashboardLayout
                subtitle="Investment Manager Health"
                title="Executive TKMI Dashboard"
            >
                <Reveal className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {kpis.map((kpi) => (
                        <KpiCard {...kpi} key={kpi.key} />
                    ))}
                </Reveal>

                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    <Reveal className="lg:col-span-2">
                        <Card
                            badge="Q3 2025 – Q3 2026"
                            title="Composite Score Trend"
                        >
                            <TrendChart />
                        </Card>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <Card title="Composite Score">
                            <GaugeChart />
                        </Card>
                    </Reveal>
                    <Reveal className="lg:col-span-2">
                        <Card title="Risk Profile">
                            <RiskBreakdown />
                        </Card>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <Card title="Factor Breakdown">
                            <FactorTable />
                        </Card>
                    </Reveal>
                </div>

                <Reveal className="mt-6">
                    <Card title="Action Plan">
                        <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                            {alerts.map((alert) => (
                                <li
                                    className="flex items-center justify-between gap-4 py-3"
                                    key={alert.key}
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                                            {alert.title}
                                        </p>
                                        <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                                            Due {alert.due}
                                        </p>
                                    </div>
                                    <span
                                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${alertColor[alert.status]}`}
                                    >
                                        {alert.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </Reveal>
            </DashboardLayout>
        </>
    );
}