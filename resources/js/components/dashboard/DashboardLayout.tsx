import { Link, router, usePage } from '@inertiajs/react';
import {
    BrainCircuit,
    Calculator,
    FileSpreadsheet,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    SlidersHorizontal,
    Sun,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import ThemeContext from './theme';

type MenuItem = {
    icon: React.ElementType;
    label: string;
    href?: string;
};

type MenuGroup = {
    label: string;
    items: MenuItem[];
};

const menuGroups: MenuGroup[] = [
    {
        label: 'Super Admin',
        items: [
            {
                icon: SlidersHorizontal,
                label: 'Rule & Regulatory Configuration',
            },
        ],
    },
    {
        label: 'Operations',
        items: [
            {
                icon: LayoutDashboard,
                label: 'Executive Dashboard',
                href: '/dashboard',
            },
            { icon: FileSpreadsheet, label: 'Excel Data Import' },
            { icon: Calculator, label: 'Assessment & Calculation' },
            { icon: BrainCircuit, label: 'Stress Test & AI Analyst' },
        ],
    },
];

type SharedProps = {
    auth: {
        user: { id: number; name: string; email: string } | null;
    };
};

type DashboardLayoutProps = {
    children: ReactNode;
    subtitle?: string;
    title: string;
};

export default function DashboardLayout({
    children,
    subtitle,
    title,
}: DashboardLayoutProps) {
    const { auth } = usePage<SharedProps>().props;

    const [dark, setDark] = useState(() => {
        const stored = localStorage.getItem('tkmi-theme');

        if (stored) {
            return stored === 'dark';
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('tkmi-theme', dark ? 'dark' : 'light');
    }, [dark]);

    function logout() {
        router.post('/logout');
    }

    return (
        <ThemeContext.Provider value={dark}>
            <div className="flex min-h-screen bg-[#f9f9f9] text-gray-900 dark:bg-gray-950 dark:text-gray-100">
                {sidebarOpen && (
                    <div
                        aria-hidden="true"
                        className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-gray-900 text-white transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
                >
                    <div className="flex items-center justify-between px-6 py-6">
                        <Link
                            className="flex items-center space-x-2"
                            href="/dashboard"
                        >
                            <span className="text-lg font-bold tracking-tight text-white">
                                TKMI <span className="text-lime-400">DIGITAL</span>
                            </span>
                            <span className="h-2 w-2 rounded-full bg-lime-400" />
                        </Link>
                        <button
                            aria-label="Tutup menu"
                            className="cursor-pointer text-gray-400 hover:text-white lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                            type="button"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-6 overflow-y-auto px-4 pb-6">
                        {menuGroups.map((group) => (
                            <div key={group.label}>
                                <p className="mb-2 px-3 text-xs font-semibold tracking-widest text-gray-500 uppercase">
                                    {group.label}
                                </p>
                                <div className="space-y-1">
                                    {group.items.map((item) =>
                                        item.href ? (
                                            <Link
                                                className="flex cursor-pointer items-center gap-3 rounded-xl bg-lime-400 px-3 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-colors hover:bg-lime-500"
                                                href={item.href}
                                                key={item.label}
                                                onClick={() =>
                                                    setSidebarOpen(false)
                                                }
                                            >
                                                <item.icon className="h-4 w-4" />
                                                {item.label}
                                            </Link>
                                        ) : (
                                            <span
                                                className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-500 opacity-70"
                                                key={item.label}
                                                title="Segera hadir"
                                            >
                                                <item.icon className="h-4 w-4" />
                                                {item.label}
                                            </span>
                                        ),
                                    )}
                                </div>
                            </div>
                        ))}
                    </nav>

                    <div className="border-t border-gray-800 p-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-400 text-sm font-bold text-gray-900">
                                {auth.user?.name.charAt(0)}
                            </div>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-white">
                                    {auth.user?.name}
                                </p>
                                <p className="truncate text-xs text-gray-400">
                                    {auth.user?.email}
                                </p>
                            </div>
                            <button
                                aria-label="Logout"
                                className="ml-auto cursor-pointer rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
                                onClick={logout}
                                title="Logout"
                                type="button"
                            >
                                <LogOut className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="flex items-center gap-4 border-b border-gray-200 bg-white/80 px-6 py-4 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
                        <button
                            aria-label="Buka menu"
                            className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden dark:text-gray-400 dark:hover:bg-gray-800"
                            onClick={() => setSidebarOpen(true)}
                            type="button"
                        >
                            <Menu className="h-5 w-5" />
                        </button>

                        <div className="min-w-0 flex-1">
                            <h1 className="font-jakarta truncate text-xl font-bold text-gray-900 dark:text-white">
                                {title}
                            </h1>
                            {subtitle && (
                                <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-3">
                            <select
                                aria-label="Periode penilaian"
                                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
                            >
                                <option>Q3 2026</option>
                                <option>Q2 2026</option>
                                <option>Q1 2026</option>
                            </select>
                            <button
                                aria-label={
                                    dark
                                        ? 'Aktifkan mode terang'
                                        : 'Aktifkan mode gelap'
                                }
                                className="cursor-pointer rounded-xl border border-gray-200 p-2.5 text-gray-500 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                                onClick={() => setDark((value) => !value)}
                                type="button"
                            >
                                {dark ? (
                                    <Sun className="h-5 w-5" />
                                ) : (
                                    <Moon className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                    </header>

                    <main className="mx-auto w-full max-w-7xl flex-1 p-6 lg:p-8">
                        {children}
                    </main>
                </div>
            </div>
        </ThemeContext.Provider>
    );
}