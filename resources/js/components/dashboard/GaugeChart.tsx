import { ArrowDown, EyeOff, Gauge, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { Counter, EASE } from '@/lib/animation';

import { compositeScore } from './dashboardData';

export type GaugeChartProps = {
    score?: number;
    previous?: number;
    rating?: string;
    status?: string;
    threshold?: number;
    watchLimit?: number;
};

export default function GaugeChart({
    score: scoreOverride,
    previous = compositeScore.previous,
    rating = compositeScore.rating,
    status = compositeScore.status,
    threshold = compositeScore.threshold,
    watchLimit = compositeScore.watchLimit,
}: GaugeChartProps) {
    const shouldReduceMotion = useReducedMotion();
    const currentScore = scoreOverride ?? compositeScore.value;
    const currentScorePosition = ((currentScore / threshold) * 100).toString() + '%';

    return (
        <div aria-label={`Composite score ${currentScore.toFixed(4)} dari batas maksimum ${threshold.toFixed(1)}`}>
            <div className="flex items-center gap-2">
                <span className="font-mono text-3xl font-semibold tracking-[-0.03em] text-dashboard-ink tabular-nums dark:text-white">
                    <Counter value={currentScore} decimals={4} duration={1.1} />
                </span>
                <EyeOff className="h-5 w-5 text-dashboard-muted dark:text-white/55" />
            </div>

            <div className="mt-3 flex items-center gap-2">
                <span className="rounded-sm bg-dashboard-accent px-2 py-1 text-[10px] font-bold tracking-wide text-[#3b4d00] uppercase">
                    {status}
                </span>
                <span className="text-xs text-dashboard-muted dark:text-white/55">
                    {rating}
                </span>
            </div>

            <div className="mt-6">
                <div className="relative h-2 overflow-visible rounded-full bg-dashboard-surface-highest dark:bg-white/10">
                    <motion.div
                        className="absolute inset-y-0 left-0 rounded-full bg-dashboard-accent"
                        initial={{
                            width: shouldReduceMotion ? currentScorePosition : 0,
                        }}
                        animate={{ width: currentScorePosition }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                    />
                    <motion.span
                        className="absolute top-1/2 h-5 w-px -translate-y-1/2 bg-dashboard-ink dark:bg-white"
                        initial={{
                            left: shouldReduceMotion ? currentScorePosition : 0,
                        }}
                        animate={{ left: currentScorePosition }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                    />
                    <span className="absolute top-1/2 right-0 h-4 w-px -translate-y-1/2 bg-red-400" />
                </div>
                <div className="mt-3 flex justify-between font-mono text-[10px] text-dashboard-muted tabular-nums dark:text-white/45">
                    <span>0.0000</span>
                    <span>Current {currentScore.toFixed(4)}</span>
                    <span className="text-red-700 dark:text-red-300">
                        Batas {threshold.toFixed(1)}
                    </span>
                </div>
            </div>

            <div className="mt-6 space-y-3">
                <div className="dashboard-clay-inset flex items-center rounded-2xl bg-dashboard-surface-low/65 p-3 dark:bg-black/10">
                    <span className="dashboard-clay mr-3 flex h-8 w-8 items-center justify-center rounded-xl bg-dashboard-surface dark:bg-white/5">
                        <ArrowDown className="h-4 w-4 text-[#4f6600] dark:text-dashboard-accent" />
                    </span>
                    <span className="flex-1 text-sm text-dashboard-muted dark:text-white/60">
                        Perubahan dari Q2
                    </span>
                    <span className="font-mono text-sm font-medium text-dashboard-ink tabular-nums dark:text-white">
                        {(currentScore - previous).toFixed(4)}
                    </span>
                </div>
                <div className="dashboard-clay-inset flex items-center rounded-2xl bg-dashboard-surface-low/65 p-3 dark:bg-black/10">
                    <span className="dashboard-clay mr-3 flex h-8 w-8 items-center justify-center rounded-xl bg-dashboard-surface dark:bg-white/5">
                        <Gauge className="h-4 w-4 text-dashboard-muted dark:text-white/60" />
                    </span>
                    <span className="flex-1 text-sm text-dashboard-muted dark:text-white/60">
                        Watch limit
                    </span>
                    <span className="font-mono text-sm font-medium text-dashboard-ink tabular-nums dark:text-white">
                        {watchLimit.toFixed(4)}
                    </span>
                </div>
                <div className="dashboard-clay-inset flex items-center rounded-2xl bg-dashboard-surface-low/65 p-3 dark:bg-black/10">
                    <span className="dashboard-clay mr-3 flex h-8 w-8 items-center justify-center rounded-xl bg-dashboard-surface dark:bg-white/5">
                        <ShieldCheck className="h-4 w-4 text-dashboard-muted dark:text-white/60" />
                    </span>
                    <span className="flex-1 text-sm text-dashboard-muted dark:text-white/60">
                        Threshold maksimum
                    </span>
                    <span className="font-mono text-sm font-medium text-dashboard-ink tabular-nums dark:text-white">
                        {threshold.toFixed(4)}
                    </span>
                </div>
            </div>
        </div>
    );
}
