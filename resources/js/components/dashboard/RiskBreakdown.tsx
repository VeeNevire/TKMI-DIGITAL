import { useReducedMotion } from 'motion/react';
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

function scoreColor(score: number, max: number) {
    if (score > max * 0.75) {
        return '#ef4444';
    }

    if (score > max * 0.625) {
        return '#d97706';
    }

    return '#c7ef47';
}

export default function RiskBreakdown({
    items,
    max = 2,
}: {
    items?: { key: string; label: string; score: number }[];
    // Mock data is on a 0–2 scale; real KRI/risk_results scores are banded 1–5 — pass max={5} for live data.
    max?: number;
}) {
    const dark = useTheme();
    const shouldReduceMotion = useReducedMotion();
    const tick = dark ? '#d1d5db' : '#4b5563';
    const label = dark ? '#f3f4f6' : '#171a14';
    const tooltipBg = dark ? '#22271f' : '#f8f7f1';
    const tooltipBorder = dark ? '#ffffff1a' : '#171a1426';

    return (
        <div>
            <div className="mb-3 flex items-center justify-between text-[10px] font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
                <span>Highest exposure first</span>
                <span>Score / {max.toFixed(2)}</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart
                    accessibilityLayer
                    data={items ?? risks}
                    layout="vertical"
                    margin={{ top: 0, right: 36, left: 0, bottom: 0 }}
                >
                    <XAxis domain={[0, max]} hide type="number" />
                    <YAxis
                        axisLine={false}
                        dataKey="label"
                        tick={{ fill: tick, fontSize: 11 }}
                        tickLine={false}
                        type="category"
                        width={118}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: tooltipBg,
                            border: `1px solid ${tooltipBorder}`,
                            borderRadius: 12,
                            boxShadow: '5px 6px 14px rgba(39,43,33,0.14)',
                            fontSize: 12,
                        }}
                        cursor={{ fill: dark ? '#ffffff08' : '#171a1408' }}
                        formatter={(value) => [
                            Number(value).toFixed(2),
                            'Inherent Risk',
                        ]}
                        labelStyle={{ color: tick, fontWeight: 600 }}
                    />
                    <Bar
                        animationDuration={850}
                        background={{ fill: dark ? '#ffffff0a' : '#171a140a' }}
                        barSize={10}
                        dataKey="score"
                        isAnimationActive={!shouldReduceMotion}
                        radius={[0, 8, 8, 0]}
                    >
                        {(items ?? risks).map((risk) => (
                            <Cell
                                fill={scoreColor(risk.score, max)}
                                key={risk.key}
                            />
                        ))}
                        <LabelList
                            dataKey="score"
                            formatter={(value) => Number(value).toFixed(1)}
                            fill={label}
                            fontFamily="monospace"
                            fontSize={11}
                            position="right"
                        />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
