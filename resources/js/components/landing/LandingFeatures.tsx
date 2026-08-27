import { ArrowRight, Gauge, Shield } from 'lucide-react';
import { motion } from 'motion/react';

import { Reveal, Rotate } from '@/lib/animation';

export default function LandingFeatures() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-12" id="features">
            <Reveal className="mb-8">
                <h2 className="text-4xl leading-tight font-bold">
                    Platform Capabilities <br /> That Drive Decisions
                </h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
                <Reveal delay={0.1} viewportMargin="-40px">
                    <div className="relative flex h-64 flex-col justify-between overflow-hidden rounded-3xl bg-gray-100 p-10">
                        <div className="relative z-10 w-2/3">
                            <div className="mb-3 flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime/20">
                                    <Gauge className="h-5 w-5 text-brand-charcoal" />
                                </div>
                                <h3 className="text-2xl font-bold">
                                    Risk Calculation Engine
                                </h3>
                            </div>
                            <p className="mb-6 text-gray-600">
                                Formula KRI, threshold versioning, AUM-weighted
                                aggregation, inherent risk, KPMR, dan composite
                                TKMI — semua auditable.
                            </p>
                            <a
                                className="flex items-center space-x-2 text-sm font-medium text-brand-charcoal hover:text-brand-charcoal/70"
                                href="#modules"
                            >
                                <span>Lihat Detail</span>
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                        <motion.div
                            className="shape-blob-1 absolute right-0 bottom-0 h-32 w-32 translate-x-1/4 translate-y-1/4 bg-brand-lime"
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 18,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                        />
                        <motion.div
                            className="absolute right-12 bottom-0 h-20 w-16 rounded-t-full bg-brand-charcoal"
                            animate={{ y: [0, -6, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        />
                    </div>
                </Reveal>
                <Reveal delay={0.2} viewportMargin="-40px">
                    <div className="relative flex h-64 flex-col justify-between overflow-hidden rounded-3xl bg-gray-100 p-10">
                        <div className="relative z-10 w-2/3">
                            <div className="mb-3 flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
                                    <Shield className="h-5 w-5 text-purple-600" />
                                </div>
                                <h3 className="text-2xl font-bold">
                                    Governance Workflow
                                </h3>
                            </div>
                            <p className="mb-6 text-gray-600">
                                Maker-checker, evidence repository, role-based
                                approval, audit trail, dan regulatory sign-off —
                                siap audit OJK.
                            </p>
                            <a
                                className="flex items-center space-x-2 text-sm font-medium text-purple-600 hover:text-purple-700"
                                href="#modules"
                            >
                                <span>Lihat Detail</span>
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                        <div className="absolute top-1/2 right-8 flex h-32 w-32 -translate-y-1/2 items-center justify-center rounded-full border-8 border-gray-200">
                            <Rotate className="absolute h-full w-full">
                                <div className="h-full w-full rounded-full border-8 border-brand-lime border-t-transparent border-r-transparent" />
                            </Rotate>
                            <Rotate
                                className="absolute h-full w-full"
                                duration={30}
                                degrees={-360}
                            >
                                <div className="h-full w-full rounded-full border-8 border-brand-charcoal border-r-transparent border-b-transparent border-l-transparent" />
                            </Rotate>
                            <svg
                                className="absolute h-16 w-16 text-black"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M7 17L17 7M17 7H10M17 7V14"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M3 20c2-2 4-6 7-4s5 2 7-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
