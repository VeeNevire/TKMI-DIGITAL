import { ArrowDown, EyeOff, Gauge, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { Counter, EASE } from '@/lib/animation';

import { compositeScore } from './dashboardData';

const { value: score, previous, rating, status, threshold } = compositeScore;
const scorePosition = `${(score / threshold) * 100}%`;

export default function GaugeChart() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div aria-label="Composite score 1.1225 dari batas maksimum 2.0">
            <div className="flex items-center gap-2">
                <span className="font-mono text-3xl font-semibold tracking-[-0.03em] text-dashboard-ink tabular-nums dark:text-white">
                    <Counter value={score} decimals={4} duration={1.1} />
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
                            width: shouldReduceMotion ? scorePosition : 0,
                        }}
                        animate={{ width: scorePosition }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                    />
                    <motion.span
                        className="absolute top-1/2 h-5 w-px -translate-y-1/2 bg-dashboard-ink dark:bg-white"
                        initial={{
                            left: shouldReduceMotion ? scorePosition : 0,
                        }}
                        animate={{ left: scorePosition }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                    />
                    <span className="absolute top-1/2 right-0 h-4 w-px -translate-y-1/2 bg-red-400" />
                </div>
                <div className="mt-3 flex justify-between font-mono text-[10px] text-dashboard-muted tabular-nums dark:text-white/45">
                    <span>0.0000</span>
                    <span>Current {score.toFixed(4)}</span>
                    <span className="text-red-700 dark:text-red-300">
                        Batas {threshold.toFixed(1)}
                    </span>
                </div>
            </div>

            <div className="mt-6 space-y-3">
                <div className="flex items-center rounded-md bg-dashboard-surface-low/60 p-3 dark:bg-white/5">
                    <span className="mr-3 flex h-8 w-8 items-center justify-center rounded-full border border-dashboard-outline/30 bg-white dark:border-white/10 dark:bg-white/5">
                        <ArrowDown className="h-4 w-4 text-[#4f6600] dark:text-dashboard-accent" />
                    </span>
                    <span className="flex-1 text-sm text-dashboard-muted dark:text-white/60">
                        Perubahan dari Q2
                    </span>
                    <span className="font-mono text-sm font-medium text-dashboard-ink tabular-nums dark:text-white">
                        -{(previous - score).toFixed(4)}
                    </span>
                </div>
                <div className="flex items-center rounded-md bg-dashboard-surface-low/60 p-3 dark:bg-white/5">
                    <span className="mr-3 flex h-8 w-8 items-center justify-center rounded-full border border-dashboard-outline/30 bg-white dark:border-white/10 dark:bg-white/5">
                        <Gauge className="h-4 w-4 text-dashboard-muted dark:text-white/60" />
                    </span>
                    <span className="flex-1 text-sm text-dashboard-muted dark:text-white/60">
                        Watch limit
                    </span>
                    <span className="font-mono text-sm font-medium text-dashboard-ink tabular-nums dark:text-white">
                        1.5000
                    </span>
                </div>
                <div className="flex items-center rounded-md bg-dashboard-surface-low/60 p-3 dark:bg-white/5">
                    <span className="mr-3 flex h-8 w-8 items-center justify-center rounded-full border border-dashboard-outline/30 bg-white dark:border-white/10 dark:bg-white/5">
                        <ShieldCheck className="h-4 w-4 text-dashboard-muted dark:text-white/60" />
                    </span>
                    <span className="flex-1 text-sm text-dashboard-muted dark:text-white/60">
                        Threshold maksimum
                    </span>
                    <span className="font-mono text-sm font-medium text-dashboard-ink tabular-nums dark:text-white">
                        2.0000
                    </span>
                </div>
            </div>
        </div>
    );
}
