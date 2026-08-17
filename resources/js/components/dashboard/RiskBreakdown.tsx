import {
    Bar,
    BarChart,
    Cell,
    LabelList,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

import { risks } from './dashboardData';
import { useTheme } from './theme';

function scoreColor(score: number) {
    if (score <= 1.25) {
        return '#22c55e';
    }

    if (score <= 1.5) {
        return '#eab308';
    }

    return '#ef4444';
}

export default function RiskBreakdown() {
    const dark = useTheme();
    const tick = dark ? '#9ca3af' : '#6b7280';
    const label = dark ? '#e5e7eb' : '#374151';
    const tooltipBg = dark ? '#111827' : '#ffffff';
    const tooltipBorder = dark ? '#374151' : '#e5e7eb';

    return (
        <ResponsiveContainer width="100%" height={280}>
            <BarChart
                data={risks}
                layout="vertical"
                margin={{ top: 0, right: 40, left: 8, bottom: 0 }}
            >
                <XAxis domain={[0, 2]} hide type="number" />
                <YAxis
                    axisLine={false}
                    dataKey="label"
                    tick={{ fill: tick, fontSize: 12 }}
                    tickLine={false}
                    type="category"
                    width={130}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: tooltipBg,
                        border: `1px solid ${tooltipBorder}`,
                        borderRadius: 12,
                        fontSize: 12,
                    }}
                    cursor={{ fill: dark ? '#1f2937' : '#f9fafb' }}
                    formatter={(value) => [
                        Number(value).toFixed(2),
                        'Inherent Risk',
                    ]}
                    labelStyle={{ color: tick, fontWeight: 600 }}
                />
                <Bar barSize={18} dataKey="score" radius={[0, 8, 8, 0]}>
                    {risks.map((risk) => (
                        <Cell
                            fill={scoreColor(risk.score)}
                            key={risk.key}
                        />
                    ))}
                    <LabelList
                        dataKey="score"
                        formatter={(value) => Number(value).toFixed(1)}
                        fill={label}
                        fontSize={12}
                        position="right"
                    />
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}