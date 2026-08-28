import {
    CheckCircle2,
    Database,
    FileCheck2,
    LineChart,
    UsersRound,
} from 'lucide-react';

import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

import { ClayCard, SectionHeading } from './Clay';

const workflow = [
    {
        icon: Database,
        step: '01',
        title: 'Kumpulkan data',
        description: 'Satukan data keuangan, parameter, dan bukti pendukung.',
    },
    {
        icon: LineChart,
        step: '02',
        title: 'Hitung dan analisis',
        description:
            'Jalankan perhitungan dengan rumus dan threshold terkontrol.',
    },
    {
        icon: UsersRound,
        step: '03',
        title: 'Review berjenjang',
        description: 'Validasi hasil melalui maker-checker dan persetujuan.',
    },
    {
        icon: FileCheck2,
        step: '04',
        title: 'Laporkan dan tindak lanjuti',
        description: 'Terbitkan laporan dan pantau penyelesaian action plan.',
    },
];

export default function LandingDetails() {
    return (
        <section
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24"
            id="governance"
        >
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                <Reveal>
                    <SectionHeading
                        description="Jejak perubahan, bukti, dan persetujuan mengikuti data sejak awal sehingga proses review lebih tertib dan transparan."
                        eyebrow="Tata kelola bawaan"
                        title="Setiap angka punya proses yang dapat ditelusuri."
                    />

                    <ClayCard
                        className="mt-8 rounded-[26px] p-6"
                        lift={false}
                        tone="dark"
                    >
                        <p className="text-sm font-bold text-brand-lime">
                            Kontrol utama
                        </p>
                        <div className="mt-4 grid gap-3 text-sm text-white/75">
                            {[
                                'Role-based access',
                                'Maker-checker approval',
                                'Versioning dan audit trail',
                            ].map((control) => (
                                <div
                                    key={control}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2 className="h-4 w-4 text-brand-lime" />
                                    {control}
                                </div>
                            ))}
                        </div>
                    </ClayCard>
                </Reveal>

                <StaggerGroup className="grid gap-5 sm:grid-cols-2">
                    {workflow.map((item, index) => (
                        <StaggerItem key={item.step}>
                            <ClayCard
                                className="h-full rounded-[26px] p-6"
                                tone={index % 2 === 0 ? 'cream' : 'sage'}
                            >
                                <article>
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="clay-surface-sm flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-lime/65">
                                            <item.icon className="h-5 w-5" />
                                        </span>
                                        <span className="text-sm font-bold text-gray-400">
                                            {item.step}
                                        </span>
                                    </div>
                                    <h3 className="mt-7 text-lg font-bold">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-clay-olive">
                                        {item.description}
                                    </p>
                                </article>
                            </ClayCard>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </div>
        </section>
    );
}
