import {
    Activity,
    ArrowUpRight,
    ClipboardCheck,
    Gauge,
    ShieldCheck,
    Target,
} from 'lucide-react';
import type { ElementType } from 'react';

import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

import { ClayCard, SectionHeading } from './Clay';

type Module = {
    icon: ElementType;
    title: string;
    description: string;
    label: string;
};

const modules: Module[] = [
    {
        icon: Gauge,
        title: 'Risk Profile & KRI',
        description:
            'Kelola threshold, pembobotan AUM, dan perhitungan inherent risk secara konsisten.',
        label: 'Analisis',
    },
    {
        icon: ShieldCheck,
        title: 'KPMR Digital',
        description:
            'Review maker-checker, bukti pendukung, persetujuan, dan audit trail dalam satu alur.',
        label: 'Governance',
    },
    {
        icon: ClipboardCheck,
        title: 'Laporan TKMI',
        description:
            'Susun ringkasan skor, rincian indikator, dan dokumen pelaporan secara terstruktur.',
        label: 'Pelaporan',
    },
    {
        icon: Target,
        title: 'Action Plan',
        description:
            'Tetapkan pemilik, tenggat, status, dan bukti penyelesaian untuk setiap temuan.',
        label: 'Tindak lanjut',
    },
    {
        icon: Activity,
        title: 'Stress Test',
        description:
            'Bandingkan skenario dan pantau indikator peringatan dini untuk keputusan ke depan.',
        label: 'Simulasi',
    },
];

const cardTones = ['cream', 'sage', 'surface', 'lime', 'cream'] as const;

export default function LandingAdvantages() {
    return (
        <section
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24"
            id="modules"
        >
            <Reveal>
                <SectionHeading
                    className="max-w-3xl"
                    description="Setiap modul berbagi data dan jejak proses yang sama agar review tidak berhenti di hasil akhir saja."
                    eyebrow="Modul terintegrasi"
                    title="Dari pengukuran risiko sampai tindak lanjut."
                />
            </Reveal>

            <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {modules.map((module, index) => (
                    <StaggerItem
                        key={module.title}
                        className={index === 0 ? 'lg:col-span-2' : ''}
                    >
                        <ClayCard
                            className="group h-full min-h-64 rounded-[28px] p-7"
                            tone={cardTones[index]}
                        >
                            <article className="flex h-full flex-col justify-between">
                                <div>
                                    <div className="flex items-start justify-between gap-4">
                                        <span className="clay-surface-sm flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-surface transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                                            <module.icon className="h-6 w-6 text-brand-charcoal" />
                                        </span>
                                        <span className="rounded-full bg-brand-lime px-3 py-1.5 text-[11px] font-bold">
                                            {module.label}
                                        </span>
                                    </div>
                                    <h3 className="mt-7 text-xl font-bold">
                                        {module.title}
                                    </h3>
                                    <p className="mt-3 max-w-xl leading-7 text-clay-olive">
                                        {module.description}
                                    </p>
                                </div>
                                <a
                                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold"
                                    href="#governance"
                                >
                                    Lihat cara kerja
                                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </article>
                        </ClayCard>
                    </StaggerItem>
                ))}
            </StaggerGroup>
        </section>
    );
}
