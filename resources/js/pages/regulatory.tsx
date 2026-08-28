import { Head, useHttp } from '@inertiajs/react';
import { CalendarPlus, Plus, RefreshCw, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
    index as configurationIndex,
    storePeriod,
    storeRegulatoryVersion,
} from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type RegulatoryVersion = {
    id: number;
    name: string;
    version: string;
    effective_from: string;
    effective_to: string | null;
    status: string;
};
type Period = {
    id: number;
    name: string;
    starts_at: string;
    ends_at: string;
    status: string;
    regulatory_version_id: number;
};
type Configuration = {
    regulatory_versions: RegulatoryVersion[];
    assessment_periods: Period[];
};
type FormData = Record<string, string | number | null>;

const initialForm: FormData = {
    name: '',
    version: '',
    effective_from: '',
    effective_to: '',
    regulatory_version_id: '',
    starts_at: '',
    ends_at: '',
};

export default function Regulatory() {
    const [configuration, setConfiguration] = useState<Configuration>({
        regulatory_versions: [],
        assessment_periods: [],
    });
    const [modal, setModal] = useState<'version' | 'period' | null>(null);
    const [formData, setFormData] = useState<FormData>(initialForm);
    const [notice, setNotice] = useState('');
    const didLoad = useRef(false);
    const http = useHttp<FormData, Configuration>(initialForm);

    const load = useCallback(() => {
        http.get(configurationIndex.url(), {
            onSuccess: (response) => setConfiguration(response),
        });
    }, [http]);

    useEffect(() => {
        if (didLoad.current) {
            return;
        }

        didLoad.current = true;
        load();
    }, [load]);

    function openVersion() {
        setFormData({ ...initialForm });
        setModal('version');
    }
    function openPeriod() {
        setFormData({
            ...initialForm,
            regulatory_version_id:
                configuration.regulatory_versions[0]?.id ?? '',
        });
        setModal('period');
    }
    function closeModal() {
        setModal(null);
        http.clearErrors();
    }
    function update(field: string, value: string | number) {
        setFormData({ ...formData, [field]: value });
    }
    function submit(event: React.FormEvent) {
        event.preventDefault();
        const url =
            modal === 'version'
                ? storeRegulatoryVersion.url()
                : storePeriod.url();
        http.setData(formData);
        http.transform(() => formData);
        http.post(url, {
            onSuccess: () => {
                closeModal();
                setNotice('Data berhasil disimpan.');
                load();
                setTimeout(() => setNotice(''), 3000);
            },
        });
    }

    return (
        <>
            <Head title="Regulatory Periods" />
            <DashboardLayout
                title="Regulatory Periods"
                subtitle="Versi regulasi dan periode assessment"
            >
                <div className="grid gap-6">
                    {notice && (
                        <div className="rounded-2xl bg-dashboard-accent px-5 py-4 text-sm font-semibold text-[#354700]">
                            {notice}
                        </div>
                    )}
                    <div className="flex flex-wrap justify-end gap-2">
                        <button
                            onClick={load}
                            type="button"
                            className="dashboard-clay flex items-center gap-2 rounded-xl bg-dashboard-surface-low px-4 py-2.5 text-xs font-bold"
                        >
                            <RefreshCw className="h-4 w-4" /> Refresh
                        </button>
                        <button
                            onClick={openVersion}
                            type="button"
                            className="flex items-center gap-2 rounded-xl bg-brand-charcoal px-4 py-2.5 text-xs font-bold text-white"
                        >
                            <Plus className="h-4 w-4" /> Regulatory Version
                        </button>
                        <button
                            onClick={openPeriod}
                            disabled={!configuration.regulatory_versions.length}
                            type="button"
                            className="flex items-center gap-2 rounded-xl bg-dashboard-accent px-4 py-2.5 text-xs font-bold"
                        >
                            <CalendarPlus className="h-4 w-4" /> Assessment
                            Period
                        </button>
                    </div>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <h2 className="text-xl font-bold">
                            Regulatory Versions
                        </h2>
                        <div className="mt-5 grid gap-3 md:grid-cols-2">
                            {configuration.regulatory_versions.map(
                                (version) => (
                                    <div
                                        className="dashboard-clay-inset rounded-2xl bg-dashboard-surface-low p-5"
                                        key={version.id}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="font-mono text-xs font-bold">
                                                    v{version.version}
                                                </p>
                                                <h3 className="mt-1 font-semibold">
                                                    {version.name}
                                                </h3>
                                            </div>
                                            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                                                {version.status.toUpperCase()}
                                            </span>
                                        </div>
                                        <p className="mt-4 text-xs text-dashboard-muted">
                                            Berlaku {version.effective_from}
                                            {version.effective_to
                                                ? ` sampai ${version.effective_to}`
                                                : ' dan seterusnya'}
                                        </p>
                                    </div>
                                ),
                            )}
                            {!configuration.regulatory_versions.length && (
                                <p className="text-sm text-dashboard-muted">
                                    Belum ada regulatory version.
                                </p>
                            )}
                        </div>
                    </section>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <h2 className="text-xl font-bold">
                            Assessment Periods
                        </h2>
                        <div className="mt-5 overflow-x-auto">
                            <table className="w-full min-w-[620px] text-left text-sm">
                                <thead className="border-b border-dashboard-outline/30 text-[10px] tracking-[0.12em] text-dashboard-muted uppercase">
                                    <tr>
                                        <th className="px-3 py-3">Nama</th>
                                        <th className="px-3 py-3">Mulai</th>
                                        <th className="px-3 py-3">Selesai</th>
                                        <th className="px-3 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {configuration.assessment_periods.map(
                                        (period) => (
                                            <tr
                                                className="border-b border-dashboard-outline/20"
                                                key={period.id}
                                            >
                                                <td className="px-3 py-4 font-semibold">
                                                    {period.name}
                                                </td>
                                                <td className="px-3 py-4 text-dashboard-muted">
                                                    {period.starts_at}
                                                </td>
                                                <td className="px-3 py-4 text-dashboard-muted">
                                                    {period.ends_at}
                                                </td>
                                                <td className="px-3 py-4">
                                                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                                                        {period.status.toUpperCase()}
                                                    </span>
                                                </td>
                                            </tr>
                                        ),
                                    )}
                                    {!configuration.assessment_periods
                                        .length && (
                                        <tr>
                                            <td
                                                className="px-3 py-8 text-center text-dashboard-muted"
                                                colSpan={4}
                                            >
                                                Belum ada assessment period.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </DashboardLayout>
            {modal && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 backdrop-blur-sm sm:items-center">
                    <div className="w-full max-w-lg rounded-[28px] bg-dashboard-surface p-6 shadow-2xl dark:bg-[#22271f]">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold">
                                {modal === 'version'
                                    ? 'Tambah Regulatory Version'
                                    : 'Tambah Assessment Period'}
                            </h2>
                            <button
                                onClick={closeModal}
                                type="button"
                                aria-label="Tutup"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form className="mt-6 grid gap-4" onSubmit={submit}>
                            {modal === 'version' ? (
                                <>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Nama
                                        <input
                                            required
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(formData.name)}
                                            onChange={(event) =>
                                                update(
                                                    'name',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Versi
                                        <input
                                            required
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(formData.version)}
                                            onChange={(event) =>
                                                update(
                                                    'version',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Berlaku mulai
                                        <input
                                            required
                                            type="date"
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(
                                                formData.effective_from,
                                            )}
                                            onChange={(event) =>
                                                update(
                                                    'effective_from',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Berlaku sampai
                                        <input
                                            type="date"
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(
                                                formData.effective_to,
                                            )}
                                            onChange={(event) =>
                                                update(
                                                    'effective_to',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                </>
                            ) : (
                                <>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Regulatory Version
                                        <select
                                            required
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(
                                                formData.regulatory_version_id,
                                            )}
                                            onChange={(event) =>
                                                update(
                                                    'regulatory_version_id',
                                                    Number(event.target.value),
                                                )
                                            }
                                        >
                                            {configuration.regulatory_versions.map(
                                                (version) => (
                                                    <option
                                                        key={version.id}
                                                        value={version.id}
                                                    >
                                                        v{version.version} —{' '}
                                                        {version.name}
                                                    </option>
                                                ),
                                            )}
                                        </select>
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Mulai
                                        <input
                                            required
                                            type="date"
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(formData.starts_at)}
                                            onChange={(event) =>
                                                update(
                                                    'starts_at',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Selesai
                                        <input
                                            required
                                            type="date"
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(formData.ends_at)}
                                            onChange={(event) =>
                                                update(
                                                    'ends_at',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Nama
                                        <input
                                            required
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(formData.name)}
                                            onChange={(event) =>
                                                update(
                                                    'name',
                                                    event.target.value,
                                                )
                                            }
                                        />
                                    </label>
                                </>
                            )}
                            <div className="flex justify-end gap-2 pt-3">
                                <button
                                    onClick={closeModal}
                                    type="button"
                                    className="rounded-xl px-4 py-2.5 text-xs font-bold text-dashboard-muted"
                                >
                                    Batal
                                </button>
                                <button
                                    disabled={http.processing}
                                    type="submit"
                                    className="rounded-xl bg-brand-charcoal px-5 py-2.5 text-xs font-bold text-white"
                                >
                                    {http.processing
                                        ? 'Menyimpan...'
                                        : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
