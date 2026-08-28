import { Link } from '@inertiajs/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'motion/react';
import { useState } from 'react';

import { login } from '@/routes';

const navItems = [
    { label: 'Platform', href: '#platform' },
    { label: 'Modul', href: '#modules' },
    { label: 'Tata Kelola', href: '#governance' },
    { label: 'Kontak', href: '#contact' },
];

export default function LandingHeader() {
    const { scrollY } = useScroll();
    const shouldReduceMotion = useReducedMotion();
    const smoothScrollY = useSpring(scrollY, {
        stiffness: 180,
        damping: 28,
        mass: 0.45,
    });
    const navMaxWidth = useTransform(smoothScrollY, [0, 140], [1280, 1120]);
    const navHeight = useTransform(smoothScrollY, [0, 100], [68, 60]);
    const navShadow = useTransform(
        smoothScrollY,
        [0, 120],
        [
            '9px 9px 22px rgba(39,43,33,0.12), -7px -7px 18px rgba(255,255,255,0.85), inset 1px 1px 2px rgba(255,255,255,0.9)',
            '5px 6px 14px rgba(39,43,33,0.13), -3px -3px 9px rgba(255,255,255,0.78), inset 1px 1px 2px rgba(255,255,255,0.85)',
        ],
    );
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        setScrolled(latest > 20);
    });

    return (
        <header className="font-jakarta fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
            <motion.nav
                className="clay-surface mx-auto w-full overflow-hidden rounded-[24px] bg-brand-off-white/88 backdrop-blur-xl"
                style={{
                    maxWidth: shouldReduceMotion
                        ? scrolled
                            ? 1120
                            : 1280
                        : navMaxWidth,
                    boxShadow: shouldReduceMotion ? undefined : navShadow,
                }}
            >
                <motion.div
                    className="flex items-center justify-between gap-5 px-4 sm:px-5"
                    style={{
                        minHeight: shouldReduceMotion
                            ? scrolled
                                ? 60
                                : 68
                            : navHeight,
                    }}
                >
                    <a
                        className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-charcoal"
                        href="#top"
                    >
                        <span className="text-lg leading-none font-bold text-brand-charcoal">
                            TKMI
                        </span>
                        <span className="h-2 w-2 rounded-[3px] bg-brand-lime shadow-[inset_1px_1px_1px_rgba(255,255,255,0.85),2px_2px_4px_rgba(39,43,33,0.16)] transition-transform group-hover:rotate-45" />
                        <span className="text-xs leading-none font-semibold tracking-[0.08em] text-clay-olive">
                            DIGITAL
                        </span>
                    </a>

                    <div className="clay-menu hidden items-center gap-1 rounded-2xl p-1 md:flex">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                className="rounded-xl px-4 py-2 text-[13px] font-medium text-clay-olive transition-colors hover:bg-white/45 hover:text-brand-charcoal"
                                href={item.href}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <Link
                        className="clay-button hidden min-h-10 items-center gap-2 rounded-xl bg-brand-charcoal px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5 md:inline-flex"
                        href={login.url()}
                    >
                        Masuk ke Sistem
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                        aria-controls="landing-mobile-menu"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
                        className="clay-menu flex h-10 w-10 items-center justify-center rounded-xl md:hidden"
                        onClick={() => setMenuOpen((open) => !open)}
                        type="button"
                    >
                        {menuOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>
                </motion.div>

                <AnimatePresence initial={false}>
                    {menuOpen && (
                        <motion.div
                            animate={{ height: 'auto', opacity: 1 }}
                            className="overflow-hidden md:hidden"
                            exit={{ height: 0, opacity: 0 }}
                            id="landing-mobile-menu"
                            initial={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                        >
                            <div className="grid gap-1 border-t border-black/6 p-3">
                                {navItems.map((item) => (
                                    <a
                                        key={item.href}
                                        className="rounded-xl px-3 py-3 text-sm font-medium text-clay-olive hover:bg-clay-sage/55 hover:text-brand-charcoal"
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                                <Link
                                    className="mt-2 flex items-center justify-between rounded-xl bg-brand-charcoal px-4 py-3 text-sm font-semibold text-white"
                                    href={login.url()}
                                >
                                    Masuk ke Sistem
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </header>
    );
}
