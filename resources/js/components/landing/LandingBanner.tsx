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
                            className="inline-flex items-center space-x-2 rounded-full bg-lime-400 px-6 py-3 font-medium text-black hover:bg-lime-500"
                            type="button"
                        >
                            <Activity className="h-5 w-5" />
                            <span>Stress Test</span>
                        </button>
                    </div>
                </Reveal>
                <motion.div
                    className="absolute right-20 bottom-0 z-20 h-[450px] w-64 translate-y-1/4 rounded-t-3xl border-8 border-gray-800 bg-white p-4 shadow-2xl"
                    initial={{ opacity: 0, y: 120 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
                >
                    <p className="mb-1 text-center text-xs text-gray-400">
                        TKMI COMPOSITE
                    </p>
                    <h3 className="mb-6 text-center text-3xl font-bold text-gray-900">
                        <Counter value={1.1225} decimals={4} duration={1.5} />
                    </h3>
                    <p className="mb-6 text-center text-sm font-medium text-green-600">
                        Rating 1 — No Action Plan Required
                    </p>
                    <div className="mb-4 rounded-xl bg-gray-900 p-4 text-white">
                        <p className="text-xs text-gray-400">Inherent Risk</p>
                        <p className="text-2xl font-bold">
                            <Counter
                                value={1.15}
                                decimals={2}
                                duration={1.5}
                                delay={0.4}
                            />
                        </p>
                    </div>
                    <p className="mb-2 text-xs font-bold text-gray-400">
                        KEY METRICS
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="h-6 w-6 rounded-full bg-blue-100" />
                                <p className="text-sm font-bold text-gray-900">
                                    KPMR Score
                                </p>
                            </div>
                            <p className="text-sm font-bold text-blue-600">
                                <Counter
                                    value={1.08}
                                    decimals={2}
                                    duration={1.5}
                                    delay={0.5}
                                />
                            </p>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="h-6 w-6 rounded-full bg-green-100" />
                                <p className="text-sm font-bold text-gray-900">
                                    Stress Test
                                </p>
                            </div>
                            <p className="text-sm font-bold text-green-600">
                                Passed
                            </p>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="h-6 w-6 rounded-full bg-purple-100" />
                                <p className="text-sm font-bold text-gray-900">
                                    AI Analyst
                                </p>
                            </div>
                            <p className="text-sm font-bold text-purple-600">
                                Active
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
