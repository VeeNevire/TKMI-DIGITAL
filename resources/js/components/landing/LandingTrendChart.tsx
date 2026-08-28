import { useReducedMotion } from 'motion/react';
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

import { cn } from '@/lib/utils';

export type LandingTrendPoint = {
    label: string;
    score: number;
};

export const landingTrendData: LandingTrendPoint[] = [
    { label: 'Mar', score: 1.31 },
    { label: 'Apr', score: 1.27 },
    { label: 'Mei', score: 1.29 },
    { label: 'Jun', score: 1.21 },
    { label: 'Jul', score: 1.18 },
    { label: 'Agu', score: 1.1225 },
];

interface LandingTrendChartProps {
    className?: string;
    compact?: boolean;
    dark?: boolean;
    data?: LandingTrendPoint[];
}

export default function LandingTrendChart({
    className,
    compact = false,
    dark = false,
    data = landingTrendData,
}: LandingTrendChartProps) {
    const shouldReduceMotion = useReducedMotion();
    const tickColor = dark ? '#ffffff80' : '#626a54';
    const gridColor = dark ? '#ffffff14' : '#171a1414';
    const tooltipBackground = dark ? '#252a21' : '#f8f7f1';

    return (
        <div
            aria-label="Grafik tren skor komposit TKMI dari Maret sampai Agustus"
            className={cn('min-h-0 w-full', className)}
            role="img"
        >
            <ResponsiveContainer height="100%" minHeight={compact ? 112 : 192}>
                <AreaChart
                    accessibilityLayer
                    data={data}
                    margin={
                        compact
                            ? { top: 10, right: 4, bottom: 0, left: 4 }
                            : { top: 12, right: 8, bottom: 0, left: -18 }
                    }
                >
                    {!compact && (
                        <CartesianGrid
                            stroke={gridColor}
                            strokeDasharray="3 5"
                            vertical={false}
                        />
                    )}
                    {!compact && (
                        <XAxis
                            axisLine={false}
                            dataKey="label"
                            tick={{ fill: tickColor, fontSize: 11 }}
                            tickLine={false}
                        />
                    )}
                    {!compact && (
                        <YAxis
                            axisLine={false}
                            domain={[1, 1.4]}
                            tick={{ fill: tickColor, fontSize: 11 }}
                            tickCount={4}
                            tickFormatter={(value: number) => value.toFixed(1)}
                            tickLine={false}
                        />
                    )}
                    <Tooltip
                        contentStyle={{
                            backgroundColor: tooltipBackground,
                            border: `1px solid ${dark ? '#ffffff1f' : '#171a1424'}`,
                            borderRadius: 12,
                            boxShadow: '4px 5px 12px rgba(39,43,33,0.12)',
                            color: dark ? '#ffffff' : '#171a14',
                            fontSize: 12,
                        }}
                        cursor={{
                            stroke: dark ? '#ffffff2e' : '#626a5440',
                            strokeDasharray: '3 4',
                        }}
                        formatter={(value) => [
                            Number(value).toFixed(4),
                            'Skor komposit',
                        ]}
                        labelStyle={{ color: tickColor, fontWeight: 600 }}
                    />
                    <Area
                        activeDot={{
                            r: 5,
                            fill: '#c7ef47',
                            stroke: dark ? '#252a21' : '#f8f7f1',
                            strokeWidth: 2,
                        }}
                        animationDuration={900}
                        dataKey="score"
                        dot={
                            compact
                                ? false
                                : {
                                      r: 3,
                                      fill: dark ? '#252a21' : '#f8f7f1',
                                      stroke: '#171a14',
                                      strokeWidth: 2,
                                  }
                        }
                        fill="#c7ef47"
                        fillOpacity={dark ? 0.13 : 0.28}
                        isAnimationActive={!shouldReduceMotion}
                        stroke={dark ? '#c7ef47' : '#171a14'}
                        strokeWidth={compact ? 2.5 : 3}
                        type="monotone"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
