import { Link } from '@inertiajs/react';

import { Shield } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';

import { cn } from '@/lib/utils';

export default function LandingHeader() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        setScrolled(latest > 16);
    });

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 md:px-6">
            <motion.nav
                className={cn(
                    'mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                    scrolled
                        ? 'mt-3 max-w-5xl rounded-2xl bg-white/70 px-6 py-3 shadow-lg ring-1 shadow-black/5 ring-white/60 backdrop-blur-xl'
                        : 'mt-0 max-w-7xl px-6 py-6',
                )}
            >
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold tracking-tight">
                            TKMI{' '}
                            <span className="text-brand-charcoal">DIGITAL</span>
                        </span>
                        <span className="h-2 w-2 rounded-full bg-brand-lime" />
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                        delay: 0.1,
                    }}
                    className="hidden space-x-8 text-sm font-medium text-gray-600 md:flex"
                >
                    <a className="hover:text-gray-900" href="#platform">
                        Platform
                    </a>
                    <a className="hover:text-gray-900" href="#modules">
                        Modul
                    </a>
                    <a className="hover:text-gray-900" href="#features">
                        Kemampuan
                    </a>
                    <a className="hover:text-gray-900" href="#contact">
                        Kontak
                    </a>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                        delay: 0.2,
                    }}
                    className="flex space-x-4"
                >
                    <Link
                        className="rounded-full border border-gray-200 px-6 py-2 text-sm font-medium hover:bg-gray-50"
                        href="/login"
                    >
                        Log In
                    </Link>
                    <button
                        className="flex items-center space-x-2 rounded-full bg-brand-charcoal px-6 py-2 text-sm font-medium text-brand-off-white hover:bg-brand-charcoal/90"
                        type="button"
                    >
                        <Shield className="h-4 w-4" />
                        <span>Explore Modules</span>
                    </button>
                </motion.div>
            </motion.nav>
        </header>
    );
}
