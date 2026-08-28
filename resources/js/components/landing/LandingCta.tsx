import { ArrowRight, ShieldCheck } from 'lucide-react';

import { Reveal } from '@/lib/animation';
import { login } from '@/routes';

import { ClayButton, ClayCard, ClayShape } from './Clay';

export default function LandingCta() {
    return (
        <section
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24"
            id="cta"
        >
            <Reveal>
                <ClayCard
                    className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-clay-sage to-brand-lime/60 px-6 py-14 text-center sm:px-10 md:py-20"
                    lift={false}
                >
                    <ClayShape
                        className="absolute -top-7 -left-5 hidden h-24 w-24 sm:block"
                        duration={9}
                        shape="cube"
                    />
                    <ClayShape
                        className="absolute -right-6 -bottom-9 hidden h-28 w-28 sm:block"
                        duration={8}
                        shape="ring"
                    />
                    <span className="clay-surface-sm relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-clay-surface">
                        <ShieldCheck className="h-7 w-7" />
                    </span>
                    <h2 className="mx-auto mt-7 max-w-3xl text-4xl leading-tight font-bold tracking-[0] md:text-5xl">
                        Bangun analisis perusahaan yang lebih tertib dan dapat
                        dipercaya.
                    </h2>
                    <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-8 text-clay-olive">
                        Masuk ke sistem untuk mulai mengelola data, penilaian,
                        dan tindak lanjut dalam satu platform.
                    </p>
                    <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <ClayButton href={login.url()} inertia>
                            Masuk ke Sistem
                            <ArrowRight className="h-5 w-5" />
                        </ClayButton>
                        <ClayButton href="#modules" variant="secondary">
                            Pelajari Modul
                        </ClayButton>
                    </div>
                </ClayCard>
            </Reveal>
        </section>
    );
}
