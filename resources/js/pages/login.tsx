import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';

import { Counter, Reveal } from '@/lib/animation';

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

        post('/login');
    }

    function logout(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        router.post('/logout');
    }

    return (
        <>
            <Head title="Login" />

            <div className="flex min-h-screen bg-[#f9f9f9]">
                <aside className="relative hidden w-[55%] flex-col justify-between overflow-hidden bg-gray-900 p-12 lg:flex">
                    <div className="shape-blob-1 absolute -top-24 -right-24 h-80 w-80 bg-brand-lime/20" />
                    <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-emerald-600/20 blur-3xl" />

                    <div className="relative z-10 flex items-center space-x-2">
                        <span className="text-2xl font-bold tracking-tight text-white">
                            TKMI <span className="text-brand-lime">DIGITAL</span>
                        </span>
                        <span className="h-2 w-2 rounded-full bg-brand-lime" />
                    </div>

                    <div className="relative z-10 max-w-lg">
                        <h1 className="font-jakarta text-4xl leading-tight font-bold text-white">
                            Governance, Risk & Compliance untuk Manajer
                            Investasi
                        </h1>
                        <p className="mt-4 text-gray-400">
                            Penilaian Tingkat Kesehatan Manajer Investasi (TKMI)
                            — teraudit, terintegrasi, dan siap regulasi OJK.
                        </p>
                    </div>

                    <div className="relative z-10 w-80 rotate-3 rounded-[32px] border-8 border-white bg-white shadow-2xl">
                        <div className="flex flex-col gap-5 rounded-[24px] bg-gray-900 p-6 text-white">
                            <div>
                                <p className="text-xs text-gray-400">
                                    TKMI Dashboard
                                </p>
                                <h3 className="text-2xl font-bold">
                                    Composite Score{' '}
                                    <Counter
                                        className="text-sm font-normal text-green-400"
                                        value={1.1225}
                                        decimals={4}
                                        duration={1.5}
                                    />
                                </h3>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-center">
                                <div className="rounded-xl bg-gray-800 p-3">
                                    <p className="text-xs text-gray-400">
                                        Inherent Risk
                                    </p>
                                    <p className="font-bold">
                                        <Counter
                                            value={1.15}
                                            decimals={2}
                                            duration={1.5}
                                        />
                                    </p>
                                </div>
                                <div className="rounded-xl bg-gray-800 p-3">
                                    <p className="text-xs text-gray-400">
                                        KPMR
                                    </p>
                                    <p className="font-bold">
                                        <Counter
                                            value={1.08}
                                            decimals={2}
                                            duration={1.5}
                                        />
                                    </p>
                                </div>
                                <div className="rounded-xl bg-gray-800 p-3">
                                    <p className="text-xs text-gray-400">
                                        Action Plan
                                    </p>
                                    <p className="font-bold">
                                        <Counter
                                            value={0}
                                            decimals={0}
                                            duration={1.5}
                                        />
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#f9f9f9] px-6 py-12">
                    <div className="shape-blob-1 absolute -top-16 -left-16 h-48 w-48 bg-brand-lime/20" />
                    <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-brand-charcoal/10 blur-3xl" />

                    <Reveal className="relative z-10 w-full max-w-sm">
                        <div className="mb-10 flex items-center justify-center space-x-2 lg:hidden">
                            <span className="text-xl font-bold tracking-tight">
                                TKMI{' '}
                                <span className="text-brand-lime">
                                    DIGITAL
                                </span>
                            </span>
                            <span className="h-2 w-2 rounded-full bg-brand-lime" />
                        </div>

                        {auth.user ? (
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-900 text-2xl font-bold text-brand-lime">
                                    {auth.user.name.charAt(0)}
                                </div>
                                <h1 className="font-jakarta text-2xl font-bold text-gray-900">
                                    Signed in as {auth.user.name}
                                </h1>
                                <p className="mt-1 text-sm text-gray-500">
                                    {auth.user.email}
                                </p>
                                <form className="mt-8" onSubmit={logout}>
                                    <button
                                        className="w-full rounded-full bg-gray-900 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                                        type="submit"
                                    >
                                        Logout
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <>
                                <div className="mb-3 flex items-center gap-2">
                                    <span className="h-px w-8 bg-brand-charcoal" />
                                    <span className="text-xs font-semibold tracking-widest text-brand-charcoal uppercase">
                                        Login
                                    </span>
                                </div>
                                <h1 className="font-jakarta text-3xl font-bold tracking-tight text-gray-900">
                                    Selamat datang kembali
                                </h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    Masuk untuk mengakses platform TKMI Digital.
                                </p>

                                <form
                                    className="mt-8 space-y-5"
                                    onSubmit={submit}
                                >
                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            className="text-sm font-medium text-gray-700"
                                            htmlFor="email"
                                        >
                                            Email
                                        </label>
                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                            <input
                                                autoComplete="email"
                                                autoFocus
                                                aria-describedby={
                                                    errors.email
                                                        ? 'email-error'
                                                        : undefined
                                                }
                                                aria-invalid={
                                                    errors.email
                                                        ? true
                                                        : undefined
                                                }
                                                className={`w-full rounded-xl border bg-white py-3 pr-4 pl-11 text-sm shadow-sm transition outline-none focus:ring-2 ${
                                                    errors.email
                                                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                                        : 'border-gray-200 focus:border-emerald-500 focus:ring-emerald-500/20'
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
                                                className="text-sm text-red-600"
                                                id="email-error"
                                                role="alert"
                                            >
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            className="text-sm font-medium text-gray-700"
                                            htmlFor="password"
                                        >
                                            Password
                                        </label>
                                        <div className="relative">
                                            <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                            <input
                                                autoComplete="current-password"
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
                                                className={`w-full rounded-xl border bg-white py-3 pr-12 pl-11 text-sm shadow-sm transition outline-none focus:ring-2 ${
                                                    errors.password
                                                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                                        : 'border-gray-200 focus:border-brand-charcoal focus:ring-brand-charcoal/20'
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
                                                className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors hover:text-gray-600"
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
                                                className="text-sm text-red-600"
                                                id="password-error"
                                                role="alert"
                                            >
                                                {errors.password}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-lime px-6 py-3.5 text-sm font-medium text-charcoal shadow-sm transition-colors hover:bg-brand-lime/80 disabled:opacity-60"
                                        disabled={processing}
                                        type="submit"
                                    >
                                        {processing && (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        )}
                                        {processing ? 'Masuk…' : 'Masuk'}
                                    </button>
                                </form>
                            </>
                        )}

                        <p className="mt-8 text-center text-sm text-gray-500">
                            <Link
                                className="inline-flex items-center gap-1.5 font-medium text-brand-charcoal hover:text-brand-charcoal/80"
                                href="/"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Kembali ke beranda
                            </Link>
                        </p>
                    </Reveal>
                </div>
            </div>
        </>
    );
}
