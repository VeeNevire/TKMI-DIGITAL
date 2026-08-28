import { Link } from '@inertiajs/react';
import { BarChart3, LogIn } from 'lucide-react';

import { login } from '@/routes';

const platformLinks = [
    { label: 'Dashboard', href: '#platform' },
    { label: 'Modul', href: '#modules' },
    { label: 'Tata Kelola', href: '#governance' },
];

export default function LandingFooter() {
    return (
        <footer
            className="mt-12 rounded-t-[32px] bg-brand-charcoal px-4 py-14 text-white shadow-[0_-10px_28px_rgba(39,43,33,0.1)] sm:px-6 md:py-16"
            id="contact"
        >
            <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_0.7fr_0.8fr]">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="clay-surface-sm flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime text-brand-charcoal">
                            <BarChart3 className="h-5 w-5" />
                        </span>
                        <span className="text-lg font-bold">TKMI DIGITAL</span>
                    </div>
                    <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
                        Platform untuk analisis kinerja, pengukuran risiko, tata
                        kelola, dan tindak lanjut Manajer Investasi.
                    </p>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-white/90">
                        Platform
                    </h3>
                    <div className="mt-4 grid gap-3 text-sm text-white/55">
                        {platformLinks.map((item) => (
                            <a
                                key={item.href}
                                className="transition-colors hover:text-white"
                                href={item.href}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-white/90">Akses</h3>
                    <p className="mt-4 text-sm leading-6 text-white/55">
                        Gunakan akun terdaftar untuk mengakses ruang kerja TKMI.
                    </p>
                    <Link
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold transition-colors hover:bg-white/15"
                        href={login.url()}
                    >
                        <LogIn className="h-4 w-4" />
                        Masuk ke Sistem
                    </Link>
                </div>
            </div>

            <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
                <span>TKMI Digital</span>
                <span>Governance, Risk & Compliance Platform</span>
            </div>
        </footer>
    );
}
