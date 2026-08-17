import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

import { trend } from './dashboardData';
import { useTheme } from './theme';

export default function TrendChart() {
    const dark = useTheme();
    const grid = dark ? '#1f2937' : '#f3f4f6';
    const tick = dark ? '#9ca3af' : '#6b7280';
    const tooltipBg = dark ? '#111827' : '#ffffff';
    const tooltipBorder = dark ? '#374151' : '#e5e7eb';

    return (
        <ResponsiveContainer width="100%" height={280}>
            <AreaChart
                data={trend}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
                <defs>
                    <linearGradient
                        id="trend-fill"
                        x1="0"
                        x2="0"
                        y1="0"
                        y2="1"
                    >
                        <stop
                            offset="0%"
                            stopColor="#c2e62a"
                            stopOpacity={0.35}
                        />
                        <stop
                            offset="100%"
                            stopColor="#c2e62a"
                            stopOpacity={0}
                        />
                    </linearGradient>
                </defs>
                <CartesianGrid
                    stroke={grid}
                    strokeDasharray="3 3"
                    vertical={false}
                />
                <XAxis
                    axisLine={false}
                    dataKey="label"
                    stroke="transparent"
                    tick={{ fill: tick, fontSize: 12 }}
                    tickLine={false}
                />
                <YAxis
                    axisLine={false}
                    domain={[1, 1.5]}
                    stroke="transparent"
                    tick={{ fill: tick, fontSize: 12 }}
                    tickLine={false}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: tooltipBg,
                        border: `1px solid ${tooltipBorder}`,
                        borderRadius: 12,
                        fontSize: 12,
                    }}
                    formatter={(value) => [
                        Number(value).toFixed(4),
                        'Composite Score',
                    ]}
                    labelStyle={{ color: tick, fontWeight: 600 }}
                />
                <Area
                    dataKey="score"
                    fill="url(#trend-fill)"
                    stroke="#c2e62a"
                    strokeWidth={2.5}
                    type="monotone"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}