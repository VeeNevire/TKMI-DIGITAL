import {
    AlertTriangle,
    ArrowUpRight,
    CheckCircle2,
    CircleGauge,
    TrendingUp,
} from 'lucide-react';

import { Counter, Reveal } from '@/lib/animation';

import { ClayCard, SectionHeading } from './Clay';
import LandingTrendChart from './LandingTrendChart';

const metrics = [
    { label: 'Inherent Risk', value: '1.15', status: 'Rendah' },
    { label: 'KPMR', value: '1.08', status: 'Memadai' },
    { label: 'Action Plan', value: '03', status: 'Dipantau' },
];

export default function LandingBanner() {
    return (
        <section
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24"
            id="platform"
        >
            <Reveal>
                <SectionHeading
                    align="center"
                    className="max-w-3xl"
                    description="Metrik utama, tren risiko, dan status tindak lanjut tersedia dalam satu tampilan yang mudah dibandingkan."
                    eyebrow="Platform terpadu"
                    title="Lihat kondisi perusahaan tanpa kehilangan konteks."
                />
            </Reveal>

            <Reveal className="mt-12" y={28}>
                <ClayCard
                    className="rounded-[32px] p-3 sm:p-5"
                    lift={false}
                    tone="cream"
                >
                    <div className="overflow-hidden rounded-[24px] bg-clay-surface shadow-[inset_3px_3px_9px_rgba(39,43,33,0.06),inset_-3px_-3px_8px_rgba(255,255,255,0.75)]">
                        <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                            <div>
                                <p className="text-sm font-bold">
                                    Dashboard Kinerja
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    PT Manajer Investasi Indonesia · Agustus
                                    2026
                                </p>
                            </div>
                            <div className="flex items-center gap-2 self-start rounded-xl bg-green-50 px-3 py-2 text-xs font-semibold text-green-800 sm:self-auto">
                                <CheckCircle2 className="h-4 w-4" />
                                Data telah direview
                            </div>
                        </div>

                        <div className="grid gap-0 lg:grid-cols-[1.4fr_0.6fr]">
                            <div className="border-b border-gray-100 p-5 sm:p-7 lg:border-r lg:border-b-0">
                                <div className="grid gap-3 sm:grid-cols-3">
                                    {metrics.map((metric) => (
                                        <div
                                            key={metric.label}
                                            className="clay-inset rounded-2xl p-4"
                                        >
                                            <p className="text-xs text-gray-500">
                                                {metric.label}
                                            </p>
                                            <div className="mt-3 flex items-end justify-between gap-2">
                                                <p className="text-2xl font-bold">
                                                    {metric.value}
                                                </p>
                                                <span className="text-[11px] font-semibold text-green-800">
                                                    {metric.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-7">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="text-sm font-bold">
                                                Tren skor komposit
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Perbandingan enam periode
                                                terakhir
                                            </p>
                                        </div>
                                        <span className="flex items-center gap-1 text-xs font-bold text-green-800">
                                            <TrendingUp className="h-4 w-4" />
                                            Stabil
                                        </span>
                                    </div>
                                    <LandingTrendChart className="mt-5 h-48" />
                                </div>
                            </div>

                            <aside className="p-5 sm:p-7">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime">
                                        <CircleGauge className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Skor TKMI
                                        </p>
                                        <p className="text-2xl font-bold">
                                            <Counter
                                                value={1.1225}
                                                decimals={4}
                                                duration={1.5}
                                            />
                                        </p>
                                    </div>
                                </div>
                                <div className="my-6 h-px bg-gray-100" />
                                <p className="text-xs font-bold tracking-[0.12em] text-gray-400 uppercase">
                                    Perhatian hari ini
                                </p>
                                <div className="mt-4 grid gap-3">
                                    <div className="flex gap-3 rounded-xl bg-amber-50 p-3">
                                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                                        <p className="text-xs leading-5 text-amber-950">
                                            Tiga bukti pendukung menunggu
                                            review.
                                        </p>
                                    </div>
                                    <div className="flex gap-3 rounded-xl bg-green-50 p-3">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                                        <p className="text-xs leading-5 text-green-950">
                                            Seluruh threshold KRI telah
                                            terverifikasi.
                                        </p>
                                    </div>
                                </div>
                                <a
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold"
                                    href="#modules"
                                >
                                    Jelajahi modul
                                    <ArrowUpRight className="h-4 w-4" />
                                </a>
                            </aside>
                        </div>
                    </div>
                </ClayCard>
            </Reveal>
        </section>
    );
}
