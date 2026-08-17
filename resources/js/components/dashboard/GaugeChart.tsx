import {
    PolarAngleAxis,
    RadialBar,
    RadialBarChart,
    ResponsiveContainer,
} from 'recharts';

import { useTheme } from './theme';

const composite = [{ name: 'Composite', value: 1.1225 }];
const max = 5;

export default function GaugeChart() {
    const dark = useTheme();
    const track = dark ? '#1f2937' : '#f3f4f6';
    const text = dark ? '#ffffff' : '#111827';
    const muted = dark ? '#9ca3af' : '#6b7280';

    return (
        <div className="relative">
            <ResponsiveContainer width="100%" height={224}>
                <RadialBarChart
                    barSize={18}
                    cx="50%"
                    cy="50%"
                    data={composite}
                    endAngle={-270}
                    innerRadius="72%"
                    outerRadius="100%"
                    startAngle={90}
                >
                    <PolarAngleAxis
                        angleAxisId={0}
                        domain={[0, max]}
                        tick={false}
                        type="number"
                    />
                    <RadialBar
                        angleAxisId={0}
                        background={{ fill: track }}
                        cornerRadius={20}
                        dataKey="value"
                        fill="#c2e62a"
                    />
                </RadialBarChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <p
                    className="font-jakarta text-3xl font-bold tracking-tight"
                    style={{ color: text }}
                >
                    1.1225
                </p>
                <p className="mt-1 text-xs font-medium" style={{ color: muted }}>
                    Peringkat 1 — Sehat
                </p>
            </div>
            <p
                className="mt-2 text-center text-xs"
                style={{ color: muted }}
            >
                Threshold maksimum: 2.0
            </p>
        </div>
    );
}