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

import { page as configuration } from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import { regulatoryPage } from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import { calculationPage } from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import { page as assessmentPage, stressPage } from '@/actions/App/Http/Controllers/Api/AssessmentController';
import { importPage } from '@/actions/App/Http/Controllers/Api/InputDataController';
import { destroy } from '@/actions/App/Http/Controllers/Auth/LoginController';
import { index as dashboard } from '@/actions/App/Http/Controllers/DashboardController';
import { cn } from '@/lib/utils';

import ThemeContext from './theme';

type MenuItem = {
    icon: React.ElementType;
    label: string;
    href?: string;
    disabled?: boolean;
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
                href: configuration.url(),
            },
            {
                icon: SlidersHorizontal,
                label: 'Regulatory Periods',
                href: regulatoryPage.url(),
            },
            {
                icon: Calculator,
                label: 'Calculation Configuration',
                href: calculationPage.url(),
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
            { icon: FileSpreadsheet, label: 'Excel Data Import', href: importPage.url() },
            { icon: Calculator, label: 'Assessment & Calculation', href: assessmentPage.url() },
            { icon: BrainCircuit, label: 'Stress Test & AI Analyst', href: stressPage.url() },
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
    const page = usePage<SharedProps>();
    const { auth } = page.props;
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

    function isActive(item: MenuItem): boolean {
        if (!item.href || item.disabled) {
            return false;
        }

        const currentPath = page.url.split('?')[0].replace(/\/$/, '') || '/';
        const itemPath = item.href.split('?')[0].replace(/\/$/, '') || '/';

        return currentPath === itemPath;
    }

    return (
        <ThemeContext.Provider value={dark}>
            <div className="font-jakarta min-h-screen overflow-x-clip bg-dashboard-background text-dashboard-ink dark:bg-[#171a14] dark:text-[#f2f0e8]">
                {sidebarOpen && (
                    <button
                        aria-label="Tutup menu navigasi"
                        className="fixed inset-0 z-30 cursor-default bg-black/45 backdrop-blur-sm lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                        type="button"
                    />
                )}

                <aside
                    className={cn(
                        'dashboard-clay fixed inset-y-0 left-0 z-40 flex h-screen w-[min(18rem,calc(100vw-1.5rem))] shrink-0 flex-col overflow-hidden rounded-none bg-dashboard-surface transition-transform duration-300 ease-out dark:bg-[#22271f]',
                        sidebarOpen
                            ? 'translate-x-0'
                            : '-translate-x-[calc(100%+1rem)]',
                        'lg:w-72 lg:translate-x-0',
                    )}
                >
                    <div className="flex min-h-24 items-center justify-between px-6">
                        <Link
                            className="group flex items-center gap-3"
                            href={dashboard()}
                        >
                            <span className="dashboard-clay flex h-10 w-10 items-center justify-center rounded-xl bg-brand-charcoal text-[10px] font-black text-brand-lime transition-transform group-hover:-translate-y-0.5 dark:bg-brand-lime dark:text-brand-charcoal">
                                TK
                            </span>
                            <span className="text-lg font-bold text-dashboard-ink dark:text-white">
                                TKMI Digital
                            </span>
                        </Link>
                        <button
                            aria-label="Tutup menu"
                            className="dashboard-clay flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-surface-low text-dashboard-muted lg:hidden dark:bg-white/5 dark:text-white/60"
                            onClick={() => setSidebarOpen(false)}
                            type="button"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="flex-1 overflow-y-auto px-3 py-2">
                        <div className="grid gap-7">
                            {menuGroups.map((group) => (
                                <div key={group.label}>
                                    <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.14em] text-dashboard-muted/65 uppercase dark:text-white/35">
                                        {group.label}
                                    </p>
                                    <div className="grid gap-2">
                                        {group.items.map((item) => {
                                            const active = isActive(item);

                                            return item.href && !item.disabled ? (
                                                <Link
                                                    aria-current={
                                                        active ? 'page' : undefined
                                                    }
                                                    className={cn(
                                                        'clay-menu flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-bold transition-colors',
                                                        active
                                                            ? 'bg-dashboard-accent text-[#354700] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.35),3px_4px_10px_rgba(109,130,43,0.18)] dark:bg-dashboard-accent dark:text-[#354700]'
                                                            : 'text-dashboard-ink hover:bg-dashboard-surface-low dark:border-white/10 dark:bg-dashboard-accent/12 dark:bg-none dark:text-white dark:hover:bg-white/10',
                                                    )}
                                                    href={item.href}
                                                    key={item.label}
                                                    onClick={() =>
                                                        setSidebarOpen(false)
                                                    }
                                                >
                                                    <span className="dashboard-clay flex h-9 w-9 items-center justify-center rounded-xl bg-dashboard-surface dark:bg-white/5">
                                                        <item.icon className="h-4.5 w-4.5" />
                                                    </span>
                                                    {item.label}
                                                    {active && (
                                                        <span className="ml-auto h-2 w-2 rounded-full bg-[#354700] dark:bg-[#354700]" />
                                                    )}
                                                </Link>
                                            ) : (
                                                <span
                                                    className="dashboard-clay-inset flex cursor-not-allowed items-center gap-3 rounded-2xl bg-dashboard-surface-low/70 px-4 py-3 text-xs font-medium text-dashboard-muted/65 dark:bg-black/10 dark:text-white/35"
                                                    key={item.label}
                                                    title="Segera hadir"
                                                >
                                                    <item.icon className="h-5 w-5" />
                                                    {item.label}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </nav>

                    <div className="m-3 rounded-2xl bg-brand-charcoal p-4 text-white shadow-[inset_1px_1px_1px_rgba(255,255,255,0.08),5px_6px_14px_rgba(39,43,33,0.2)]">
                        <p className="text-[10px] font-semibold tracking-[0.12em] text-brand-lime uppercase">
                            System status
                        </p>
                        <p className="mt-2 text-xs text-white/65">
                            Seluruh modul operasional berjalan normal.
                        </p>
                    </div>
                </aside>

                <div className="flex min-h-screen min-w-0 flex-col lg:ml-72">
                    <header className="dashboard-clay sticky top-0 z-50 flex min-h-20 w-full self-start items-center gap-4 border-x-0 border-t-0 border-b border-dashboard-outline/20 bg-dashboard-surface/95 px-4 shadow-[0_8px_24px_rgba(39,43,33,0.08)] backdrop-blur-xl sm:px-6 dark:border-white/10 dark:bg-[#22271f]/95">
                        <button
                            aria-label="Buka menu"
                            className="dashboard-clay flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-surface-low text-dashboard-muted lg:hidden dark:bg-white/5 dark:text-white"
                            onClick={() => setSidebarOpen(true)}
                            type="button"
                        >
                            <Menu className="h-5 w-5" />
                        </button>

                        <div className="relative hidden w-64 sm:block">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-dashboard-muted" />
                            <input
                                aria-label="Cari"
                                className="dashboard-clay-inset h-10 w-full rounded-xl bg-dashboard-surface-low pr-4 pl-10 text-sm outline-none placeholder:text-dashboard-muted/70 focus:ring-2 focus:ring-dashboard-accent/60 dark:bg-black/10 dark:text-white"
                                placeholder="Search"
                                type="search"
                            />
                        </div>

                        <div className="ml-auto flex items-center gap-1 sm:gap-2">
                            {[
                                { label: 'Pesan', icon: Mail },
                                { label: 'Notifikasi', icon: Bell },
                            ].map((action) => (
                                <button
                                    aria-label={action.label}
                                    className="dashboard-clay relative flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-surface-low text-dashboard-muted transition-transform hover:-translate-y-0.5 dark:bg-white/5 dark:text-white/70"
                                    key={action.label}
                                    type="button"
                                >
                                    <action.icon className="h-4.5 w-4.5" />
                                    {action.label === 'Notifikasi' && (
                                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-600" />
                                    )}
                                </button>
                            ))}
                            <select
                                aria-label="Periode penilaian"
                                className="dashboard-clay-inset hidden h-10 rounded-xl bg-dashboard-surface-low px-3 text-xs font-semibold text-dashboard-ink outline-none focus:ring-2 focus:ring-dashboard-accent/60 md:block dark:bg-black/10 dark:text-white"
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
                                className="dashboard-clay flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-surface-low text-dashboard-muted transition-transform hover:-translate-y-0.5 dark:bg-white/5 dark:text-white/70"
                                onClick={() => setDark((value) => !value)}
                                type="button"
                            >
                                {dark ? (
                                    <Sun className="h-4.5 w-4.5" />
                                ) : (
                                    <Moon className="h-4.5 w-4.5" />
                                )}
                            </button>
                            <div className="ml-1 flex items-center gap-3 border-l border-dashboard-outline/50 pl-3 sm:ml-2 sm:pl-4 dark:border-white/10">
                                <div className="hidden text-right md:block">
                                    <p className="max-w-36 truncate text-xs font-semibold dark:text-white">
                                        {auth.user?.name}
                                    </p>
                                    <p className="max-w-36 truncate text-[11px] text-dashboard-muted dark:text-white/55">
                                        {auth.user?.email}
                                    </p>
                                </div>
                                <div className="dashboard-clay flex h-10 w-10 items-center justify-center rounded-xl bg-dashboard-surface-container text-sm font-bold dark:bg-dashboard-accent/15 dark:text-dashboard-accent">
                                    {auth.user?.name.charAt(0)}
                                </div>
                                <button
                                    aria-label="Logout"
                                    className="dashboard-clay hidden h-10 w-10 items-center justify-center rounded-xl bg-dashboard-surface-low text-dashboard-muted transition-colors hover:text-red-700 sm:flex dark:bg-white/5 dark:text-white/60"
                                    onClick={logout}
                                    title="Logout"
                                    type="button"
                                >
                                    <LogOut className="h-4.5 w-4.5" />
                                </button>
                            </div>
                        </div>
                    </header>

                    <main className="flex-1 p-4 pb-20 sm:p-6 sm:pb-20">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-semibold text-dashboard-ink sm:text-[32px] dark:text-white">
                                    {title}
                                </h1>
                                {subtitle && (
                                    <p className="mt-1 text-xs text-dashboard-muted dark:text-white/55">
                                        {subtitle}
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    className="clay-button flex min-h-10 items-center rounded-xl bg-brand-charcoal px-5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 dark:bg-dashboard-accent dark:text-brand-charcoal"
                                    href={importPage.url()}
                                >
                                    Import Data
                                </Link>
                                <Link
                                    className="dashboard-clay flex min-h-10 items-center rounded-xl bg-dashboard-surface px-5 text-sm font-medium transition-transform hover:-translate-y-0.5 dark:bg-[#22271f] dark:text-white"
                                    href={assessmentPage.url()}
                                >
                                    Assessment
                                </Link>
                            </div>
                        </div>
                        {children}
                    </main>
                </div>
            </div>
        </ThemeContext.Provider>
    );
}
