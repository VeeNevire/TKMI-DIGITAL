import {
    Activity,
    ArrowRight,
    CheckCircle2,
    FileCheck2,
    ShieldCheck,
    TrendingUp,
} from 'lucide-react';

import { Counter, Reveal } from '@/lib/animation';
import { login } from '@/routes';

import { ClayButton, ClayCard, ClayShape } from './Clay';
import LandingTrendChart from './LandingTrendChart';

const benefits = ['Perhitungan terukur', 'Alur persetujuan', 'Siap diaudit'];

export default function LandingHero() {
    return (
        <section
            className="relative overflow-hidden px-4 pt-32 pb-20 sm:px-6 md:pt-40 md:pb-28"
            id="top"
        >
            <ClayShape
                className="absolute top-32 left-[4%] hidden h-12 w-12 lg:block"
                duration={8}
                shape="cube"
            />
            <ClayShape
                className="absolute right-[5%] bottom-14 hidden h-16 w-28 xl:block"
                duration={9}
                shape="capsule"
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                <Reveal>
                    <div className="clay-menu inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-clay-olive">
                        <ShieldCheck className="h-4 w-4 text-brand-charcoal" />
                        Governance, Risk & Compliance
                    </div>
                    <h1 className="mt-7 max-w-xl text-5xl leading-[1.05] font-bold tracking-[0] text-brand-charcoal md:text-6xl">
                        Analisis kinerja keuangan yang lebih{' '}
                        <span className="relative inline-block">
                            meyakinkan.
                            <span className="absolute right-0 -bottom-1 left-0 -z-10 h-4 -rotate-1 rounded-full bg-gradient-to-r from-brand-lime to-clay-sage" />
                        </span>
                    </h1>
                    <p className="mt-7 max-w-xl text-lg leading-8 text-clay-olive">
                        TKMI Digital menyatukan data keuangan, indikator risiko,
                        KPMR, dan tindak lanjut dalam satu ruang kerja yang
                        terukur dan mudah ditelusuri.
                    </p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <ClayButton href="#platform">
                            Lihat Dashboard Demo
                            <ArrowRight className="h-4 w-4" />
                        </ClayButton>
                        <ClayButton
                            href={login.url()}
                            inertia
                            variant="secondary"
                        >
                            Masuk ke Sistem
                        </ClayButton>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-clay-olive">
                        {benefits.map((benefit) => (
                            <span
                                key={benefit}
                                className="flex items-center gap-2"
                            >
                                <CheckCircle2 className="h-4 w-4 text-green-800" />
                                {benefit}
                            </span>
                        ))}
                    </div>
                </Reveal>

                <Reveal
                    className="relative mx-auto w-full max-w-2xl pb-10"
                    delay={0.12}
                    y={30}
                >
                    <div className="clay-surface absolute inset-5 -rotate-3 rounded-[32px] bg-clay-sage/70" />
                    <ClayCard
                        className="relative rotate-[1.5deg] rounded-[32px] p-3 sm:p-5"
                        lift={false}
                    >
                        <div className="overflow-hidden rounded-[24px] bg-brand-charcoal text-white shadow-[inset_3px_3px_8px_rgba(255,255,255,0.04),inset_-4px_-4px_10px_rgba(0,0,0,0.18)]">
                            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                                <div className="flex items-center gap-3">
                                    <span className="clay-surface-sm flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime text-brand-charcoal">
                                        <Activity className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Ringkasan TKMI
                                        </p>
                                        <p className="text-xs text-white/50">
                                            Periode Agustus 2026
                                        </p>
                                    </div>
                                </div>
                                <span className="rounded-full bg-brand-lime/15 px-3 py-1.5 text-xs font-semibold text-brand-lime">
                                    Terverifikasi
                                </span>
                            </div>

                            <div className="grid gap-5 p-5 sm:grid-cols-[0.8fr_1.2fr] sm:p-6">
                                <div className="flex flex-col justify-between gap-6">
                                    <div>
                                        <p className="text-xs text-white/50">
                                            Skor Komposit
                                        </p>
                                        <p className="mt-2 text-4xl font-bold">
                                            <Counter
                                                value={1.1225}
                                                decimals={4}
                                                duration={1.5}
                                            />
                                        </p>
                                        <span className="mt-3 inline-flex rounded-lg bg-brand-lime/15 px-2.5 py-1 text-xs font-semibold text-brand-lime">
                                            Sehat / Risiko rendah
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.18),inset_-1px_-1px_3px_rgba(255,255,255,0.06)]">
                                            <p className="text-[11px] text-white/45">
                                                Inherent Risk
                                            </p>
                                            <p className="mt-1 text-lg font-bold">
                                                1.15
                                            </p>
                                        </div>
                                        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.18),inset_-1px_-1px_3px_rgba(255,255,255,0.06)]">
                                            <p className="text-[11px] text-white/45">
                                                KPMR
                                            </p>
                                            <p className="mt-1 text-lg font-bold">
                                                1.08
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-[20px] bg-white/[0.06] p-4 shadow-[inset_2px_2px_7px_rgba(0,0,0,0.16),inset_-1px_-1px_3px_rgba(255,255,255,0.06)]">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="text-xs text-white/50">
                                                Tren kinerja
                                            </p>
                                            <p className="mt-1 font-semibold">
                                                Stabil selama 6 bulan
                                            </p>
                                        </div>
                                        <TrendingUp className="h-5 w-5 text-brand-lime" />
                                    </div>
                                    <LandingTrendChart
                                        className="mt-5 h-28"
                                        compact
                                        dark
                                    />
                                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                                        <span className="text-white/50">
                                            Action plan terbuka
                                        </span>
                                        <span className="font-semibold text-brand-lime">
                                            0 item
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ClayCard>

                    <ClayCard
                        className="absolute -bottom-1 left-2 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-6"
                        tone="cream"
                    >
                        <FileCheck2 className="h-5 w-5 text-green-800" />
                        <div>
                            <p className="text-xs font-bold">
                                Audit trail aktif
                            </p>
                            <p className="text-[11px] text-clay-olive">
                                Bukti tersimpan otomatis
                            </p>
                        </div>
                    </ClayCard>
                    <ClayShape
                        className="absolute -top-8 -right-2 hidden h-14 w-14 sm:block"
                        shape="sphere"
                    />
                    <ClayShape
                        className="absolute right-8 -bottom-5 hidden h-14 w-14 sm:block"
                        duration={8}
                        shape="ring"
                    />
                </Reveal>
            </div>
        </section>
    );
}
