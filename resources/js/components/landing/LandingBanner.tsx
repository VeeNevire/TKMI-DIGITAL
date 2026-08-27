import { Activity, Gauge, Shield } from 'lucide-react';
import { motion } from 'motion/react';

import { Counter, EASE, Reveal } from '@/lib/animation';

export default function LandingBanner() {
    return (
        <section
            className="relative mx-auto max-w-7xl px-6 py-20"
            id="platform"
        >
            <div className="relative flex h-80 flex-col items-center justify-between overflow-hidden rounded-3xl bg-gray-900 p-12 md:flex-row md:p-20">
                <Reveal className="relative z-10 w-full md:w-1/2" y={20}>
                    <h2 className="mb-8 text-4xl leading-tight font-bold text-white">
                        Unified Dashboard <br /> for Risk Intelligence
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        <button
                            className="inline-flex items-center space-x-2 rounded-full bg-white/10 px-6 py-3 font-medium text-white hover:bg-white/20"
                            type="button"
                        >
                            <Shield className="h-5 w-5" />
                            <span>Risk Profile</span>
                        </button>
                        <button
                            className="inline-flex items-center space-x-2 rounded-full bg-white/10 px-6 py-3 font-medium text-white hover:bg-white/20"
                            type="button"
                        >
                            <Gauge className="h-5 w-5" />
                            <span>KPMR Assessment</span>
                        </button>
                        <button
                            className="inline-flex items-center space-x-2 rounded-full bg-brand-lime px-6 py-3 font-medium text-brand-charcoal hover:bg-brand-lime/90"
                            type="button"
                        >
                            <Activity className="h-5 w-5" />
                            <span>Stress Test</span>
                        </button>
                    </div>
                </Reveal>
            </div>
            <motion.div
                className="absolute right-20 bottom-0 z-20 h-[500px] w-[260px] translate-y-1/4 rounded-[38px] border-[9px] border-gray-900 bg-white shadow-2xl"
                initial={{ opacity: 0, y: 120 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            >
                {/* Tombol kiri */}
                <div className="absolute top-24 -left-[13px] h-10 w-1 rounded-l-md bg-gray-800" />
                <div className="absolute top-40 -left-[13px] h-14 w-1 rounded-l-md bg-gray-800" />
                <div className="absolute top-56 -left-[13px] h-14 w-1 rounded-l-md bg-gray-800" />

                {/* Tombol kanan */}
                <div className="absolute top-36 -right-[13px] h-20 w-1 rounded-r-md bg-gray-800" />

                {/* Screen */}
                <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-white">
                    {/* Dynamic Island / Notch */}
                    <div className="absolute top-3 left-1/2 z-20 h-6 w-20 -translate-x-1/2 rounded-full bg-gray-950">
                        <div className="absolute top-1/2 right-2 h-2 w-2 -translate-y-1/2 rounded-full bg-gray-800" />
                    </div>

                    {/* Content */}
                    <div className="h-full overflow-y-auto px-4 pt-12 pb-8">
                        <p className="mb-1 text-center text-xs text-gray-400">
                            TKMI COMPOSITE
                        </p>

                        <h3 className="mb-4 text-center text-3xl font-bold text-gray-900">
                            <Counter
                                value={1.1225}
                                decimals={4}
                                duration={1.5}
                            />
                        </h3>

                        <p className="mb-6 text-center text-xs font-medium text-brand-charcoal">
                            Rating 1 — No Action Plan Required
                        </p>

                        <div className="mb-5 rounded-2xl bg-gray-900 p-4 text-white">
                            <p className="text-xs text-gray-400">
                                Inherent Risk
                            </p>

                            <p className="text-2xl font-bold">
                                <Counter
                                    value={1.15}
                                    decimals={2}
                                    duration={1.5}
                                    delay={0.4}
                                />
                            </p>
                        </div>

                        <p className="mb-3 text-xs font-bold tracking-wider text-gray-400">
                            KEY METRICS
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-7 w-7 rounded-full bg-brand-charcoal" />

                                    <p className="text-sm font-semibold text-gray-900">
                                        KPMR Score
                                    </p>
                                </div>

                                <p className="text-sm font-bold text-brand-charcoal">
                                    <Counter
                                        value={1.08}
                                        decimals={2}
                                        duration={1.5}
                                        delay={0.5}
                                    />
                                </p>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-7 w-7 rounded-full bg-brand-lime/20" />

                                    <p className="text-sm font-semibold text-gray-900">
                                        Stress Test
                                    </p>
                                </div>

                                <p className="text-sm font-bold text-brand-charcoal">
                                    Passed
                                </p>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-7 w-7 rounded-full bg-purple-100" />

                                    <p className="text-sm font-semibold text-gray-900">
                                        AI Analyst
                                    </p>
                                </div>

                                <p className="text-sm font-bold text-purple-600">
                                    Active
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Home Indicator */}
                    <div className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-gray-900" />
                </div>
            </motion.div>
        </section>
    );
}
