import { Clipboard, Gauge, Shield, Sparkles } from 'lucide-react';

import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

type Advantage = {
    icon: React.ElementType;
    title: string;
    desc: string;
    button: string;
};

const advantages: Advantage[] = [
    {
        icon: Gauge,
        title: 'Risk Profile & KRI',
        desc: 'Threshold versioning, AUM-weighted aggregation, inherent risk calculation, dan composite TKMI scoring',
        button: 'Lihat Modul',
    },
    {
        icon: Shield,
        title: 'KPMR Digital Assessment',
        desc: 'Maker-checker workflow, evidence repository, role-based approval, audit trail, regulatory sign-off',
        button: 'Lihat Modul',
    },
    {
        icon: Clipboard,
        title: 'TKMI & Regulatory Report',
        desc: 'Auto-generate laporan format OJK, composite score breakdown, action plan tracking, export Excel/PDF',
        button: 'Lihat Modul',
    },
    {
        icon: Sparkles,
        title: 'Stress Test & AI Risk Analyst',
        desc: 'Scenario analysis, early warning detection, Monte Carlo simulation, action plan automation',
        button: 'Lihat Modul',
    },
];

export default function LandingAdvantages() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-20" id="modules">
            <div className="grid gap-12 md:grid-cols-4">
                <Reveal className="md:col-span-1">
                    <h2 className="mb-4 text-4xl font-bold">Modul TKMI</h2>
                    <p className="text-gray-600">
                        Enam modul terintegrasi untuk end-to-end investment
                        manager governance, risk assessment, dan regulatory
                        compliance.
                    </p>
                </Reveal>
                <StaggerGroup className="grid gap-x-12 gap-y-16 sm:grid-cols-2 md:col-span-3">
                    {advantages.map((advantage) => (
                        <StaggerItem key={advantage.title}>
                            <h4 className="mb-2 flex items-center gap-2 text-lg font-bold">
                                <advantage.icon className="h-6 w-6 text-brand-charcoal" />
                                {advantage.title}
                            </h4>
                            <p className="mb-4 text-sm text-gray-600">
                                {advantage.desc}
                            </p>
                            <button
                                className="rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-brand-charcoal hover:bg-brand-lime/10"
                                type="button"
                            >
                                {advantage.button}
                            </button>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </div>
        </section>
    );
}
