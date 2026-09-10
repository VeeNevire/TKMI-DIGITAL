import { Head, useHttp } from '@inertiajs/react';
import { Download, FileSpreadsheet, Upload } from 'lucide-react';
import { useState } from 'react';

import { index as configurationIndex } from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import { importExcel } from '@/actions/App/Http/Controllers/Api/InputDataController';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type Period = { id: number; name: string; starts_at: string; ends_at: string };
type UploadForm = { file: File | null; assessment_period_id: number | string };
type Configuration = { assessment_periods: Period[] };

export default function Import() {
    const [periods, setPeriods] = useState<Period[]>([]);
    const [message, setMessage] = useState('');
    const http = useHttp<UploadForm, { row_count: number }>({
        file: null,
        assessment_period_id: '',
    });
    const configHttp = useHttp<Record<string, never>, Configuration>({});

    function loadPeriods() {
        configHttp.get(configurationIndex.url(), {
            onSuccess: (response) => setPeriods(response.assessment_periods),
        });
    }

    function submit(event: React.FormEvent) {
        event.preventDefault();
        http.post(importExcel.url(), {
            onSuccess: (response) =>
                setMessage(`${response.row_count} baris berhasil diimport.`),
        });
    }

    return (
        <>
            <Head title="Excel Data Import" />
            <DashboardLayout
                title="Excel Data Import"
                subtitle="Import Fund, MI, KPMR, dan Factor input"
            >
                <div className="mx-auto w-full max-w-3xl">
                    <div className="dashboard-clay rounded-[28px] bg-dashboard-surface p-6 sm:p-8 dark:bg-[#22271f]">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dashboard-accent">
                                    <FileSpreadsheet className="h-6 w-6" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">
                                        Upload workbook TKMI
                                    </h2>
                                    <p className="mt-1 text-sm text-dashboard-muted">
                                        Gunakan template dengan sheet Fund_Data,
                                        MI_Data, KPMR_Input, dan Factor_Input.
                                    </p>
                                </div>
                            </div>
                            <a
                                className="dashboard-clay flex shrink-0 items-center gap-2 rounded-xl bg-dashboard-surface-low px-4 py-2.5 text-xs font-bold text-dashboard-ink transition-transform hover:-translate-y-0.5 dark:bg-white/5 dark:text-white"
                                href="/dashboard/import/template"
                            >
                                <Download className="h-4 w-4" />
                                Download Template
                            </a>
                        </div>
                        {message && (
                            <div className="mt-5 rounded-xl bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-800">
                                {message}
                            </div>
                        )}
                        <form className="mt-8 grid gap-5" onSubmit={submit}>
                            <label className="grid gap-2 text-xs font-bold">
                                File Excel
                                <input
                                    required
                                    accept=".xlsx"
                                    type="file"
                                    className="rounded-xl border border-dashed border-dashboard-outline/50 bg-dashboard-surface-low p-4 text-sm"
                                    onChange={(event) =>
                                        http.setData(
                                            'file',
                                            event.target.files?.[0] ?? null,
                                        )
                                    }
                                />
                                {http.errors.file && (
                                    <span className="text-red-600">
                                        {String(http.errors.file)}
                                    </span>
                                )}
                            </label>
                            <label className="grid gap-2 text-xs font-bold">
                                Assessment Period{' '}
                                <span className="font-normal text-dashboard-muted">
                                    Periode bulanan/kuartalan data ini —
                                    wajib diisi agar bisa dipakai saat
                                    Assessment & Calculation
                                </span>
                                <select
                                    required
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                    value={String(
                                        http.data.assessment_period_id,
                                    )}
                                    onFocus={loadPeriods}
                                    onChange={(event) =>
                                        http.setData(
                                            'assessment_period_id',
                                            Number(event.target.value) || '',
                                        )
                                    }
                                >
                                    <option value="">Pilih periode</option>
                                    {periods.map((period) => (
                                        <option
                                            value={period.id}
                                            key={period.id}
                                        >
                                            {period.name} ({period.starts_at} —{' '}
                                            {period.ends_at})
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <button
                                disabled={http.processing}
                                type="submit"
                                className="flex items-center justify-center gap-2 rounded-xl bg-brand-charcoal px-5 py-3 text-xs font-bold text-white"
                            >
                                <Upload className="h-4 w-4" />
                                {http.processing
                                    ? 'Mengimport...'
                                    : 'Import Workbook'}
                            </button>
                        </form>
                    </div>
                </div>
            </DashboardLayout>
        </>
    );
}
