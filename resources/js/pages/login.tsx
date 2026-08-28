import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    Mail,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';

import {
    destroy,
    store,
} from '@/actions/App/Http/Controllers/Auth/LoginController';
import { Counter, Reveal } from '@/lib/animation';
import { home } from '@/routes';

type LoginForm = {
    email: string;
    password: string;
};

type SharedProps = {
    auth: {
        user: { id: number; name: string; email: string } | null;
    };
};

export default function Login() {
    const { auth } = usePage<SharedProps>().props;
    const { data, setData, post, processing, errors } = useForm<LoginForm>({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post(store.url());
    }

    function logout(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        router.post(destroy.url());
    }

    return (
        <>
            <Head title="Login" />

            <main className="font-jakarta relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-off-white px-4 py-10 text-brand-charcoal sm:px-6">
                <div className="clay-surface-sm absolute top-[10%] left-[8%] hidden h-16 w-16 rotate-12 rounded-[22px] bg-clay-sage lg:block" />
                <div className="clay-surface-sm absolute right-[9%] bottom-[12%] hidden h-20 w-32 -rotate-6 rounded-full bg-brand-lime/70 lg:block" />
                <div className="clay-surface-sm absolute top-[18%] right-[16%] hidden h-8 w-8 rounded-full bg-clay-cream xl:block" />

                <Reveal className="relative z-10 w-full max-w-md" y={18}>
                    <section className="clay-surface rounded-[32px] bg-clay-surface p-5 sm:p-7">
                        <header className="text-center">
                            <Link
                                className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-charcoal"
                                href={home.url()}
                            >
                                <span className="text-xl font-bold">TKMI</span>
                                <span className="h-2 w-2 rounded-[3px] bg-brand-lime shadow-[inset_1px_1px_1px_rgba(255,255,255,0.85),2px_2px_4px_rgba(39,43,33,0.16)]" />
                                <span className="text-xs font-semibold tracking-[0.08em] text-clay-olive">
                                    DIGITAL
                                </span>
                            </Link>
                            <h1 className="mt-6 text-3xl leading-tight font-bold">
                                {auth.user
                                    ? `Signed in as ${auth.user.name}`
                                    : 'Selamat datang kembali'}
                            </h1>
                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-clay-olive">
                                {auth.user
                                    ? auth.user.email
                                    : 'Masuk untuk mengakses platform Governance, Risk & Compliance TKMI Digital.'}
                            </p>
                        </header>

                        <div className="mt-6 rounded-[22px] bg-brand-charcoal p-4 text-white shadow-[inset_2px_2px_5px_rgba(255,255,255,0.05),inset_-3px_-3px_8px_rgba(0,0,0,0.2),5px_6px_14px_rgba(39,43,33,0.2)]">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-[10px] font-semibold tracking-[0.12em] text-brand-lime uppercase">
                                        TKMI Composite Score
                                    </p>
                                    <p className="mt-1 text-2xl font-bold tabular-nums">
                                        <Counter
                                            value={1.1225}
                                            decimals={4}
                                            duration={1.2}
                                        />
                                    </p>
                                </div>
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-lime text-brand-charcoal shadow-[inset_1px_1px_2px_rgba(255,255,255,0.8)]">
                                    <ShieldCheck className="h-5 w-5" />
                                </span>
                            </div>
                            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center">
                                {[
                                    ['Inherent Risk', '1.15'],
                                    ['KPMR', '1.08'],
                                    ['Action Plan', '0'],
                                ].map(([label, value]) => (
                                    <div key={label}>
                                        <p className="text-[9px] text-white/45">
                                            {label}
                                        </p>
                                        <p className="mt-1 text-sm font-bold">
                                            {value}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {auth.user ? (
                            <div className="mt-7">
                                <div className="clay-inset mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-clay-cream text-2xl font-bold">
                                    {auth.user.name.charAt(0)}
                                </div>
                                <form className="mt-6" onSubmit={logout}>
                                    <button
                                        className="clay-button min-h-12 w-full rounded-2xl bg-brand-charcoal px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                                        type="submit"
                                    >
                                        Logout
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <form className="mt-7 grid gap-5" onSubmit={submit}>
                                <div className="grid gap-1.5">
                                    <label
                                        className="text-sm font-semibold"
                                        htmlFor="email"
                                    >
                                        Email
                                    </label>
                                    <div className="relative">
                                        <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-clay-olive" />
                                        <input
                                            aria-describedby={
                                                errors.email
                                                    ? 'email-error'
                                                    : undefined
                                            }
                                            aria-invalid={
                                                errors.email ? true : undefined
                                            }
                                            autoComplete="email"
                                            autoFocus
                                            className={`clay-inset min-h-12 w-full rounded-2xl bg-clay-cream py-3 pr-4 pl-11 text-sm transition outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                                                errors.email
                                                    ? 'border-red-500 focus:ring-red-500/25'
                                                    : 'focus:ring-brand-lime/80'
                                            }`}
                                            disabled={processing}
                                            id="email"
                                            onChange={(event) =>
                                                setData(
                                                    'email',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder="user@gmail.com"
                                            type="email"
                                            value={data.email}
                                        />
                                    </div>
                                    {errors.email && (
                                        <p
                                            className="text-sm text-red-700"
                                            id="email-error"
                                            role="alert"
                                        >
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div className="grid gap-1.5">
                                    <label
                                        className="text-sm font-semibold"
                                        htmlFor="password"
                                    >
                                        Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-clay-olive" />
                                        <input
                                            aria-describedby={
                                                errors.password
                                                    ? 'password-error'
                                                    : undefined
                                            }
                                            aria-invalid={
                                                errors.password
                                                    ? true
                                                    : undefined
                                            }
                                            autoComplete="current-password"
                                            className={`clay-inset min-h-12 w-full rounded-2xl bg-clay-cream py-3 pr-12 pl-11 text-sm transition outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                                                errors.password
                                                    ? 'border-red-500 focus:ring-red-500/25'
                                                    : 'focus:ring-brand-lime/80'
                                            }`}
                                            disabled={processing}
                                            id="password"
                                            onChange={(event) =>
                                                setData(
                                                    'password',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder={
                                                showPassword
                                                    ? 'password'
                                                    : '••••••••'
                                            }
                                            type={
                                                showPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            value={data.password}
                                        />
                                        <button
                                            aria-label={
                                                showPassword
                                                    ? 'Sembunyikan password'
                                                    : 'Tampilkan password'
                                            }
                                            className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-clay-olive transition-colors hover:bg-white/40 hover:text-brand-charcoal"
                                            disabled={processing}
                                            onClick={() =>
                                                setShowPassword(
                                                    (visible) => !visible,
                                                )
                                            }
                                            type="button"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p
                                            className="text-sm text-red-700"
                                            id="password-error"
                                            role="alert"
                                        >
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                <button
                                    className="clay-button mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-charcoal px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                                    disabled={processing}
                                    type="submit"
                                >
                                    {processing && (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    )}
                                    {processing ? 'Masuk…' : 'Masuk'}
                                </button>
                            </form>
                        )}

                        <p className="mt-7 text-center text-sm text-clay-olive">
                            <Link
                                className="inline-flex items-center gap-1.5 font-semibold text-brand-charcoal hover:opacity-70"
                                href={home.url()}
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Kembali ke beranda
                            </Link>
                        </p>
                    </section>
                </Reveal>
            </main>
        </>
    );
}
