import {
    Activity,
    Clipboard,
    Gauge,
    Shield,
    Sparkles,
    Target,
} from 'lucide-react';

import {
    Counter,
    Reveal,
    StaggerGroup,
    StaggerItem,
} from '@/lib/animation';

type Module = {
    icon: React.ElementType;
    title: string;
    desc: string;
    badge?: string;
};

const modules: Module[] = [
    {
        icon: Gauge,
        title: 'Risk Profile & KRI',
        desc: 'Threshold versioning, AUM-weighted aggregation, inherent risk calculation, composite TKMI scoring',
        badge: 'Core',
    },
    {
        icon: Shield,
        title: 'KPMR Digital Assessment',
        desc: 'Maker-checker workflow, evidence repository, role-based approval, audit trail, regulatory sign-off',
        badge: 'Core',
    },
    {
        icon: Clipboard,
        title: 'TKMI & Regulatory Report',
        desc: 'Auto-generate laporan format OJK, composite score breakdown, action plan tracking, export Excel/PDF',
        badge: 'Core',
    },
    {
        icon: Target,
        title: 'Action Plan Management',
        desc: 'Automated action plan generation, progress tracking, deadline alerts, evidence attachment',
        badge: 'New',
    },
    {
        icon: Sparkles,
        title: 'Stress Test & AI Analyst',
        desc: 'Monte Carlo scenario analysis, early warning detection, scenario builder, AI-powered risk insights',
        badge: 'AI',
    },
    {
        icon: Activity,
        title: 'Forward-Looking Risk',
        desc: 'Factor-based scoring, trend analysis, peer benchmarking, regulatory horizon scanning',
        badge: 'AI',
    },
];

export default function LandingDetails() {
    return (
        <section
            className="mx-auto max-w-7xl space-y-32 px-6 py-20"
            id="features"
        >
            <div className="flex flex-col items-center gap-16 md:flex-row">
                <Reveal className="relative w-full md:w-1/2" y={30}>
                    <div className="relative z-10 flex h-64 w-full flex-col justify-end rounded-3xl bg-gray-900 p-8 text-white">
                        <div className="mb-4 text-right">
                            <p className="text-xl font-bold text-lime-400">
                                <Counter
                                    value={1.1225}
                                    decimals={4}
                                    duration={1.5}
                                />
                            </p>
                            <p className="text-sm text-gray-400">
                                Composite TKMI Score
                            </p>
                        </div>
                        <svg
                            className="h-24 w-full text-lime-400"
                            fill="none"
                            preserveAspectRatio="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 100 100"
                        >
                            <path d="M0,80 Q10,60 20,70 T40,40 T60,60 T80,20 T100,30" />
                        </svg>
                    </div>
                </Reveal>
                <Reveal className="w-full md:w-1/2" delay={0.15}>
                    <h2 className="mb-4 text-4xl font-bold">
                        Risk Calculation Engine
                    </h2>
                    <p className="text-gray-600">
                        Engine perhitungan risiko berbasis aturan (RuleEngine)
                        dengan presisi desimal (bcmath), mendukung versioning
                        threshold, agregasi AUM-weighted, inherent risk, KPMR
                        scoring, dan composite TKMI — semuanya fully auditable
                        dan siap regulasi OJK.
                    </p>
                </Reveal>
            </div>

            <div className="flex flex-col items-center gap-16 md:flex-row">
                <Reveal className="w-full md:w-5/12">
                    <h2 className="font-jakarta mb-6 text-5xl leading-tight font-bold">
                        6 Integrated Modules <br /> in One Platform
                    </h2>
                    <p className="text-lg leading-relaxed text-gray-600">
                        Dari risk profiling hingga stress testing — semua modul
                        terhubung dalam satu alur kerja teraudit. Tidak ada data
                        silo, tidak ada perhitungan manual.
                    </p>
                </Reveal>
                <StaggerGroup
                    className="font-jakarta relative grid h-[500px] w-full grid-cols-1 gap-6 md:w-7/12 md:grid-cols-2"
                    staggerDelay={0.08}
                >
                    {modules.map((module, index) => (
                        <StaggerItem key={module.title} className="relative">
                            <div
                                className="rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-transform hover:-translate-y-1"
                                style={{ zIndex: 10 - index }}
                            >
                                <div className="mb-4 flex items-center space-x-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50">
                                        <module.icon className="h-6 w-6 text-gray-800" />
                                    </div>
                                    <div>
                                        <p className="text-base font-bold text-gray-900">
                                            {module.title}
                                        </p>
                                        {module.badge && (
                                            <p className="mt-0.5 text-xs font-medium text-blue-600">
                                                {module.badge}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600">
                                    {module.desc}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </div>
        </section>
    );
}
