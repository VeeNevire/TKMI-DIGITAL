import { Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    BrainCircuit,
    Calculator,
    FileSpreadsheet,
    LayoutDashboard,
    LogOut,
    Mail,
    Menu,
    Moon,
    Search,
    SlidersHorizontal,
    Sun,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { destroy } from '@/actions/App/Http/Controllers/Auth/LoginController';
import { index as dashboard } from '@/actions/App/Http/Controllers/DashboardController';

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
                href: dashboard.url(),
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
        router.post(destroy.url());
    }

    return (
        <ThemeContext.Provider value={dark}>
            <div className="min-h-screen overflow-x-hidden bg-dashboard-background text-dashboard-ink dark:bg-[#151c27] dark:text-[#ebf1ff]">
                {sidebarOpen && (
                    <button
                        aria-label="Tutup menu navigasi"
                        className="fixed inset-0 z-30 cursor-default bg-black/50 backdrop-blur-[2px] lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                        type="button"
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col border-r border-dashboard-outline bg-dashboard-background transition-transform duration-300 ease-out dark:border-white/15 dark:bg-[#2a313d] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
                >
                    <div className="flex min-h-24 items-center justify-between px-6">
                        <Link
                            className="group flex items-center gap-3"
                            href={dashboard()}
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-black text-[10px] font-black text-white transition-transform duration-200 group-hover:-translate-y-0.5 dark:bg-white dark:text-black">
                                TK
                            </span>
                            <span className="text-lg font-bold tracking-tight text-dashboard-ink dark:text-white">
                                TKMI Digital
                            </span>
                        </Link>
                        <button
                            aria-label="Tutup menu"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-dashboard-muted transition-colors hover:bg-dashboard-surface-low lg:hidden dark:text-white/60 dark:hover:bg-white/10"
                            onClick={() => setSidebarOpen(false)}
                            type="button"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-6 overflow-y-auto py-2">
                        {menuGroups.map((group) => (
                            <div key={group.label}>
                                <p className="mb-2 px-4 text-[10px] font-semibold tracking-[0.14em] text-dashboard-muted/60 uppercase dark:text-white/35">
                                    {group.label}
                                </p>
                                <div className="space-y-0.5">
                                    {group.items.map((item) =>
                                        item.href ? (
                                            <Link
                                                className="relative flex cursor-pointer items-center gap-3 border-l-4 border-dashboard-accent bg-dashboard-surface-container px-4 py-3 text-xs font-bold text-dashboard-ink opacity-80 transition-colors hover:opacity-100 dark:bg-white/10 dark:text-white"
                                                href={item.href}
                                                key={item.label}
                                                onClick={() =>
                                                    setSidebarOpen(false)
                                                }
                                            >
                                                <item.icon className="h-5 w-5" />
                                                {item.label}
                                            </Link>
                                        ) : (
                                            <span
                                                className="flex cursor-not-allowed items-center gap-3 px-5 py-3 text-xs font-medium text-dashboard-muted/60 dark:text-white/35"
                                                key={item.label}
                                                title="Segera hadir"
                                            >
                                                <item.icon className="h-5 w-5" />
                                                {item.label}
                                            </span>
                                        ),
                                    )}
                                </div>
                            </div>
                        ))}
                    </nav>
                </aside>

                <div className="flex min-h-screen min-w-0 flex-col lg:ml-60">
                    <header className="sticky top-0 z-20 flex h-20 items-center gap-4 border-b border-dashboard-outline/30 bg-dashboard-background px-4 sm:px-6 dark:border-white/10 dark:bg-[#2a313d]">
                        <button
                            aria-label="Buka menu"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-dashboard-outline/50 bg-white text-dashboard-muted transition-colors hover:bg-dashboard-surface-low lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-white"
                            onClick={() => setSidebarOpen(true)}
                            type="button"
                        >
                            <Menu className="h-5 w-5" />
                        </button>

                        <div className="relative hidden w-64 sm:block">
                            <Search className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-dashboard-muted" />
                            <input
                                aria-label="Cari"
                                className="h-10 w-full rounded-sm border border-dashboard-outline/50 bg-white pr-4 pl-10 text-sm outline-none placeholder:text-dashboard-muted/70 focus:border-dashboard-outline focus:ring-0 dark:border-white/15 dark:bg-white/5 dark:text-white"
                                placeholder="Search"
                                type="search"
                            />
                        </div>

                        <div className="ml-auto flex items-center gap-1 sm:gap-2">
                            <button
                                aria-label="Pesan"
                                className="flex h-10 w-10 items-center justify-center rounded-full text-dashboard-muted transition-colors hover:bg-dashboard-surface-low dark:text-white/70 dark:hover:bg-white/10"
                                type="button"
                            >
                                <Mail className="h-5 w-5" />
                            </button>
                            <button
                                aria-label="Notifikasi"
                                className="relative flex h-10 w-10 items-center justify-center rounded-full text-dashboard-muted transition-colors hover:bg-dashboard-surface-low dark:text-white/70 dark:hover:bg-white/10"
                                type="button"
                            >
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-600" />
                            </button>
                            <select
                                aria-label="Periode penilaian"
                                className="hidden h-10 rounded-sm border border-dashboard-outline/50 bg-white px-3 text-xs font-semibold text-dashboard-ink outline-none focus:border-dashboard-outline focus:ring-0 md:block dark:border-white/15 dark:bg-white/5 dark:text-white"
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
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-dashboard-muted transition-colors hover:bg-dashboard-surface-low dark:text-white/70 dark:hover:bg-white/10"
                                onClick={() => setDark((value) => !value)}
                                type="button"
                            >
                                {dark ? (
                                    <Sun className="h-5 w-5" />
                                ) : (
                                    <Moon className="h-5 w-5" />
                                )}
                            </button>
                            <div className="ml-1 flex items-center gap-3 border-l border-dashboard-outline/30 pl-3 sm:ml-2 sm:pl-4">
                                <div className="hidden text-right md:block">
                                    <p className="max-w-36 truncate text-xs font-semibold text-dashboard-ink dark:text-white">
                                        {auth.user?.name}
                                    </p>
                                    <p className="max-w-36 truncate text-[11px] text-dashboard-muted dark:text-white/55">
                                        {auth.user?.email}
                                    </p>
                                </div>
                                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-dashboard-outline/30 bg-dashboard-surface-container text-sm font-bold text-dashboard-ink dark:border-white/15 dark:bg-white/10 dark:text-white">
                                    {auth.user?.name.charAt(0)}
                                </div>
                                <button
                                    aria-label="Logout"
                                    className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full text-dashboard-muted transition-colors hover:bg-dashboard-surface-low hover:text-red-700 sm:flex dark:text-white/60 dark:hover:bg-white/10"
                                    onClick={logout}
                                    title="Logout"
                                    type="button"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </header>

                    <main className="flex-1 p-4 pb-20 sm:p-6 sm:pb-20">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-semibold tracking-[-0.02em] text-dashboard-ink sm:text-[32px] dark:text-white">
                                    {title}
                                </h1>
                                {subtitle && (
                                    <p className="mt-1 text-xs text-dashboard-muted dark:text-white/55">
                                        {subtitle}
                                    </p>
                                )}
                            </div>
                            <div className="flex gap-3">
                                <button
                                    className="h-10 rounded-sm bg-black px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-black"
                                    type="button"
                                >
                                    Import Data
                                </button>
                                <button
                                    className="h-10 rounded-sm border border-dashboard-outline bg-white px-5 text-sm font-medium text-dashboard-ink transition-colors hover:bg-dashboard-surface-low dark:border-white/20 dark:bg-white/5 dark:text-white"
                                    type="button"
                                >
                                    Assessment
                                </button>
                            </div>
                        </div>
                        {children}
                    </main>
                </div>
            </div>
        </ThemeContext.Provider>
    );
}
