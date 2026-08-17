import { ChevronDown, Shield } from 'lucide-react';
import { motion } from 'motion/react';

import { Bounce, Counter, EASE, Float } from '@/lib/animation';

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function LandingHero() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-12">
            <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-3xl bg-lime-400 p-12 md:flex-row md:p-20">
                <motion.div
                    className="relative z-10 max-w-lg"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.span
                        variants={itemVariants}
                        className="mb-4 inline-block rounded-full bg-white/50 px-3 py-1 text-xs font-semibold text-gray-900"
                    >
                        [ Enterprise GRC + Investment Risk ]
                    </motion.span>
                    <motion.h1
                        variants={itemVariants}
                        className="mb-6 text-5xl leading-tight font-bold tracking-tight md:text-6xl"
                    >
                        Dari Data Regulasi <br /> menjadi Intelijen Risiko.
                    </motion.h1>
                    <motion.p
                        variants={itemVariants}
                        className="mb-10 w-4/5 text-lg text-gray-800"
                    >
                        Platform terpadu untuk penilaian Tingkat Kesehatan
                        Manajer Investasi (TKMI). Otomatisasi KRI, KPMR digital,
                        stress testing, dan pelaporan regulatif — semua dalam
                        satu alur kerja teraudit.
                    </motion.p>
                    <motion.div
                        variants={itemVariants}
                        className="flex items-center space-x-4"
                    >
                        <a
                            className="flex items-center space-x-2 rounded-full bg-blue-600 px-8 py-4 font-medium text-white hover:bg-blue-700"
                            href="#modules"
                        >
                            <Shield className="h-5 w-5" />
                            <span>Selengkapnya</span>
                        </a>
                    </motion.div>
                    <motion.div variants={itemVariants} className="mt-16">
                        <a
                            className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                            href="#platform"
                        >
                            <span>Lihat Platform</span>
                            <Bounce y={[0, 5]} duration={1.5}>
                                <ChevronDown className="h-4 w-4" />
                            </Bounce>
                        </a>
                    </motion.div>
                    <motion.svg
                        className="absolute top-10 right-0 h-32 w-32 translate-x-full -translate-y-1/2 text-blue-600"
                        fill="none"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
                        stroke="currentColor"
                        strokeWidth={3}
                        viewBox="0 0 200 200"
                    >
                        <path
                            d="M10,50 Q100,0 180,50 T150,150 Q100,180 20,100"
                            strokeLinecap="round"
                        />
                        <path
                            d="M10,90 L20,100 L30,80"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </motion.svg>
                </motion.div>
                <motion.div
                    className="relative mt-12 flex h-96 w-full justify-end md:mt-0 md:w-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Float
                        className="absolute top-0 right-0 h-[500px] w-64"
                        y={[0, -10]}
                        duration={4}
                    >
                        <div className="flex h-full w-full translate-x-[20%] -translate-y-[10%] rotate-6 flex-col justify-between overflow-hidden rounded-[40px] border-8 border-white bg-white shadow-2xl">
                            <div className="flex h-full w-full flex-col justify-between bg-gray-900 p-6 text-white">
                                <div>
                                    <p className="text-xs text-gray-400">
                                        TKMI Dashboard
                                    </p>
                                    <h3 className="text-2xl font-bold">
                                        Composite Score{' '}
                                        <Counter
                                            className="text-sm font-normal text-green-400"
                                            value={1.1225}
                                            decimals={4}
                                            duration={1.5}
                                        />
                                    </h3>
                                </div>
                                <div className="relative h-32 w-full border-b border-gray-700">
                                    <svg
                                        className="absolute bottom-0 h-full w-full text-lime-400"
                                        fill="none"
                                        preserveAspectRatio="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        viewBox="0 0 100 100"
                                    >
                                        <path d="M0,80 Q20,20 40,60 T80,40 T100,10" />
                                    </svg>
                                </div>
                                <div className="grid grid-cols-3 gap-2 pb-4 text-center">
                                    <div className="rounded-xl bg-gray-800 p-3">
                                        <p className="text-xs text-gray-400">
                                            Inherent Risk
                                        </p>
                                        <p className="font-bold">
                                            <Counter
                                                value={1.15}
                                                decimals={2}
                                                duration={1.5}
                                                delay={0.6}
                                            />
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-gray-800 p-3">
                                        <p className="text-xs text-gray-400">
                                            KPMR
                                        </p>
                                        <p className="font-bold">
                                            <Counter
                                                value={1.08}
                                                decimals={2}
                                                duration={1.5}
                                                delay={0.7}
                                            />
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-gray-800 p-3">
                                        <p className="text-xs text-gray-400">
                                            Action Plan
                                        </p>
                                        <p className="font-bold">
                                            <Counter
                                                value={0}
                                                decimals={0}
                                                duration={1.5}
                                                delay={0.8}
                                            />
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Float>
                    <Float
                        className="absolute top-20 right-20 z-10 h-[500px] w-72"
                        y={[0, 8]}
                        duration={5}
                    >
                        <div className="-translate-y-[20%] -rotate-3 overflow-hidden rounded-[40px] border-8 border-gray-100 bg-white shadow-2xl">
                            <div className="p-6">
                                <h3 className="mb-4 text-xl font-bold">
                                    Risk Profile & KRI
                                </h3>
                                <div className="mb-6 flex items-center rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-400">
                                    <svg
                                        className="mr-2 h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                        />
                                    </svg>
                                    Cari KRI, threshold, factor...
                                </div>
                                <p className="mb-2 text-xs font-bold tracking-wider text-gray-400">
                                    MODULES
                                </p>
                                <div className="space-y-3">
                                    <div className="rounded-xl border border-lime-200 bg-lime-50 p-4">
                                        <p className="text-sm font-bold text-gray-900">
                                            Risk Profile & KRI
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Pemberian versi ambang batas,
                                            tertimbang AUM
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                                        <p className="text-sm font-bold text-gray-900">
                                            KPMR Digital Assessment
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Maker-checker, repositori bukti
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
                                        <p className="text-sm font-bold text-gray-900">
                                            TKMI & Regulatory Report
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Auto-generate format OJK
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                                        <p className="text-sm font-bold text-gray-900">
                                            Stress Test & AI Analyst
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Analisis skenario, peringatan dini
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Float>
                </motion.div>
            </div>
        </section>
    );
}
