import { useReducedMotion } from 'motion/react';
import {
    CartesianGrid,
    Line,
    LineChart,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

import { compositeScore, trend as mockTrend } from './dashboardData';
import { useTheme } from './theme';

type TrendPoint = { label: string; score: number };

export default function TrendChart({
    items,
    watchLimit = compositeScore.watchLimit,
}: {
    items?: TrendPoint[];
    watchLimit?: number;
}) {
    const dark = useTheme();
    const trend = items?.length ? items : mockTrend;
    const scores = trend.map((point) => point.score);
    const netChange = scores.length > 1 ? scores[scores.length - 1] - scores[0] : 0;
    const netChangePercent = scores.length > 1 && scores[0] !== 0 ? (netChange / scores[0]) * 100 : 0;
    const shouldReduceMotion = useReducedMotion();
    const grid = dark ? '#ffffff14' : '#171a1414';
    const tick = dark ? '#9ca3af' : '#6b7280';
    const line = '#c7ef47';
    const tooltipBg = dark ? '#22271f' : '#f8f7f1';
    const tooltipBorder = dark ? '#ffffff1a' : '#171a1426';

    return (
        <div>
            <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                <span className="flex items-center gap-2">
                    <span
                        className="h-0.5 w-5"
                        style={{ backgroundColor: line }}
                    />
                    Composite score
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-px w-5 border-t border-dashed border-red-500" />
                    Watch limit {watchLimit.toFixed(2)}
                </span>
            </div>
            <ResponsiveContainer width="100%" height={270}>
                <LineChart
                    accessibilityLayer
                    data={trend}
                    margin={{ top: 12, right: 12, left: -16, bottom: 0 }}
                >
                    <CartesianGrid
                        stroke={grid}
                        strokeDasharray="2 5"
                        vertical={false}
                    />
                    <XAxis
                        axisLine={false}
                        dataKey="label"
                        stroke="transparent"
                        tick={{ fill: tick, fontSize: 11 }}
                        tickLine={false}
                    />
                    <YAxis
                        axisLine={false}
                        domain={['dataMin - 0.1', 'dataMax + 0.1']}
                        stroke="transparent"
                        tick={{ fill: tick, fontSize: 11 }}
                        tickCount={4}
                        tickLine={false}
                    />
                    <ReferenceLine
                        stroke="#ef4444"
                        strokeDasharray="5 5"
                        strokeOpacity={0.65}
                        y={watchLimit}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: tooltipBg,
                            border: `1px solid ${tooltipBorder}`,
                            borderRadius: 12,
                            boxShadow: '5px 6px 14px rgba(39,43,33,0.14)',
                            fontSize: 12,
                        }}
                        formatter={(value) => [
                            Number(value).toFixed(4),
                            'Composite Score',
                        ]}
                        labelStyle={{ color: tick, fontWeight: 600 }}
                    />
                    <Line
                        activeDot={{ r: 5, fill: line, strokeWidth: 0 }}
                        animationDuration={900}
                        dataKey="score"
                        dot={{
                            r: 3,
                            fill: tooltipBg,
                            stroke: line,
                            strokeWidth: 2,
                        }}
                        stroke={line}
                        strokeWidth={2.5}
                        type="monotone"
                        isAnimationActive={!shouldReduceMotion}
                    />
                </LineChart>
            </ResponsiveContainer>
            <div className="mt-2 flex items-center justify-between border-t border-dashboard-outline/30 pt-3 text-xs dark:border-white/10">
                <span className="text-gray-500 dark:text-gray-400">
                    Net improvement
                </span>
                <span
                    className={`font-mono font-bold tabular-nums ${netChange <= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}
                >
                    {netChange.toFixed(4)} / {netChangePercent.toFixed(1)}%
                </span>
            </div>
        </div>
    );
}
