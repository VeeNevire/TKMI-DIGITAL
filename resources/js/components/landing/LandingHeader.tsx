import { Link } from '@inertiajs/react';

import { Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function LandingHeader() {
    return (
        <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold tracking-tight">
                        TKMI <span className="text-blue-600">DIGITAL</span>
                    </span>
                    <span className="h-2 w-2 rounded-full bg-lime-400" />
                </div>
            </motion.div>
            <motion.nav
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
            </motion.nav>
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
                    className="flex items-center space-x-2 rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    type="button"
                >
                    <Shield className="h-4 w-4" />
                    <span>Explore Modules</span>
                </button>
            </motion.div>
        </header>
    );
}
