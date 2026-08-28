import { FileSpreadsheet, ScanSearch, Workflow } from 'lucide-react';

import { Reveal, StaggerGroup, StaggerItem } from '@/lib/animation';

import { ClayCard, SectionHeading } from './Clay';

const problems = [
    {
        icon: FileSpreadsheet,
        number: '01',
        title: 'Data tersebar',
        description:
            'Data keuangan, KRI, dan bukti pendukung sering berada di banyak file dan versi.',
    },
    {
        icon: ScanSearch,
        number: '02',
        title: 'Analisis sulit ditelusuri',
        description:
            'Perubahan rumus dan nilai membutuhkan jejak yang jelas untuk proses review.',
    },
    {
        icon: Workflow,
        number: '03',
        title: 'Tindak lanjut terputus',
        description:
            'Temuan, persetujuan, dan action plan perlu terhubung dalam satu alur kerja.',
    },
];

export default function LandingFeatures() {
    return (
        <section
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24"
            id="features"
        >
            <Reveal>
                <SectionHeading
                    className="max-w-3xl"
                    description="Kurangi ketergantungan pada spreadsheet manual dan satukan proses analisis dari pengumpulan data sampai tindak lanjut."
                    eyebrow="Mengapa TKMI Digital"
                    title="Satu sumber data untuk keputusan yang lebih jelas."
                />
            </Reveal>

            <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
                {problems.map((problem, index) => (
                    <StaggerItem key={problem.number}>
                        <ClayCard
                            className="group h-full rounded-[26px] p-7"
                            tone={
                                index === 0
                                    ? 'cream'
                                    : index === 1
                                      ? 'sage'
                                      : 'surface'
                            }
                        >
                            <article>
                                <div className="flex items-start justify-between gap-4">
                                    <span className="clay-surface-sm flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-lime/55">
                                        <problem.icon className="h-6 w-6" />
                                    </span>
                                    <span className="text-sm font-bold text-gray-400">
                                        {problem.number}
                                    </span>
                                </div>
                                <h3 className="mt-8 text-xl font-bold">
                                    {problem.title}
                                </h3>
                                <p className="mt-3 leading-7 text-clay-olive">
                                    {problem.description}
                                </p>
                            </article>
                        </ClayCard>
                    </StaggerItem>
                ))}
            </StaggerGroup>
        </section>
    );
}
