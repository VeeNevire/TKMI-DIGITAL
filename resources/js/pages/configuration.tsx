import { Head, useHttp } from '@inertiajs/react';
import { Plus, RefreshCw, ShieldOff, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
    deactivateRisk,
    deactivateKri,
    index as configurationIndex,
    storeKri,
    storeRisk,
    updateKri,
    updateRisk,
} from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type Risk = {
    id: number;
    code: string;
    name: string;
    category: string;
    is_active: boolean;
    sort_order: number;
    kri_definitions: Kri[];
};
type Kri = {
    id: number;
    risk_type_id: number;
    code: string;
    name: string;
    unit: string | null;
    direction: string;
    is_active: boolean;
};
type Configuration = { risk_types: Risk[] };
type FormData = Record<string, string | number | boolean | null>;

const emptyForm: FormData = {
    code: '',
    name: '',
    category: 'product',
    risk_type_id: '',
    unit: '',
    direction: 'higher_is_worse',
};

export default function Configuration() {
    const [configuration, setConfiguration] = useState<Configuration>({
        risk_types: [],
    });
    const [modal, setModal] = useState<'risk' | 'kri' | null>(null);
    const [editingRisk, setEditingRisk] = useState<Risk | null>(null);
    const [editingKri, setEditingKri] = useState<Kri | null>(null);
    const [formData, setFormData] = useState<FormData>(emptyForm);
    const [notice, setNotice] = useState('');
    const didLoad = useRef(false);
    const http = useHttp<FormData, Configuration>(emptyForm);

    const activeRisks = useMemo(
        () => configuration.risk_types.filter((risk) => risk.is_active),
        [configuration],
    );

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

    function openRisk() {
        setEditingRisk(null);
        setFormData({ ...emptyForm });
        setModal('risk');
    }
    function editRisk(risk: Risk) {
        setEditingRisk(risk);
        setFormData({
            ...emptyForm,
            code: risk.code,
            name: risk.name,
            category: risk.category,
        });
        setModal('risk');
    }
    function openKri(riskId: number) {
        setEditingKri(null);
        setFormData({ ...emptyForm, risk_type_id: riskId });
        setModal('kri');
    }
    function editKri(kri: Kri) {
        setEditingKri(kri);
        setFormData({
            ...emptyForm,
            risk_type_id: kri.risk_type_id,
            code: kri.code,
            name: kri.name,
            unit: kri.unit,
            direction: kri.direction,
        });
        setModal('kri');
    }
    function closeModal() {
        setModal(null);
        setEditingRisk(null);
        setEditingKri(null);
        http.clearErrors();
    }

    function submit(event: React.FormEvent) {
        event.preventDefault();
        const url =
            modal === 'risk'
                ? editingRisk
                    ? updateRisk.url(editingRisk.id)
                    : storeRisk.url()
                : editingKri
                  ? updateKri.url(editingKri.id)
                  : storeKri.url();
        http.setData(formData);
        http.transform(() => formData);
        http.post(url, {
            onSuccess: () => {
                closeModal();
                setNotice(
                    modal === 'risk'
                        ? 'Risk type berhasil disimpan.'
                        : 'KRI berhasil disimpan.',
                );
                load();
                setTimeout(() => setNotice(''), 3000);
            },
        });
    }

    function deactivate(risk: Risk) {
        if (!window.confirm(`Nonaktifkan ${risk.name}?`)) {
            return;
        }

        http.post(deactivateRisk.url(risk.id), {
            onSuccess: () => {
                setNotice('Risk type dinonaktifkan.');
                load();
            },
        });
    }

    function deactivateKriItem(kri: Kri) {
        if (!window.confirm(`Nonaktifkan ${kri.name}?`)) {
            return;
        }

        http.post(deactivateKri.url(kri.id), {
            onSuccess: () => {
                setNotice('KRI dinonaktifkan.');
                load();
            },
        });
    }

    return (
        <>
            <Head title="Konfigurasi TKMI" />
            <DashboardLayout
                title="Konfigurasi TKMI"
                subtitle="Risk taxonomy dan key risk indicator"
            >
                <div className="grid gap-6">
                    {notice && (
                        <div className="rounded-2xl bg-dashboard-accent px-5 py-4 text-sm font-semibold text-[#354700]">
                            {notice}
                        </div>
                    )}
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.14em] text-dashboard-muted uppercase">
                                    Super Admin
                                </p>
                                <h2 className="mt-1 text-xl font-bold">
                                    Risk Type
                                </h2>
                                <p className="mt-1 text-sm text-dashboard-muted">
                                    Kelola taxonomy risiko organisasi.
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={load}
                                    type="button"
                                    className="dashboard-clay flex items-center gap-2 rounded-xl bg-dashboard-surface-low px-4 py-2.5 text-xs font-bold"
                                >
                                    <RefreshCw className="h-4 w-4" /> Refresh
                                </button>
                                <button
                                    onClick={openRisk}
                                    type="button"
                                    className="flex items-center gap-2 rounded-xl bg-brand-charcoal px-4 py-2.5 text-xs font-bold text-white"
                                >
                                    <Plus className="h-4 w-4" /> Tambah Risk
                                </button>
                            </div>
                        </div>
                        <div className="mt-6 overflow-x-auto">
                            <table className="w-full min-w-[680px] text-left text-sm">
                                <thead className="border-b border-dashboard-outline/30 text-[10px] tracking-[0.12em] text-dashboard-muted uppercase">
                                    <tr>
                                        <th className="px-3 py-3">Kode</th>
                                        <th className="px-3 py-3">Nama</th>
                                        <th className="px-3 py-3">Kategori</th>
                                        <th className="px-3 py-3">KRI</th>
                                        <th className="px-3 py-3">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activeRisks.map((risk) => (
                                        <tr
                                            className="border-b border-dashboard-outline/20"
                                            key={risk.id}
                                        >
                                            <td className="px-3 py-4 font-mono text-xs font-bold">
                                                {risk.code}
                                            </td>
                                            <td className="px-3 py-4 font-semibold">
                                                {risk.name}
                                            </td>
                                            <td className="px-3 py-4 text-dashboard-muted">
                                                {risk.category}
                                            </td>
                                            <td className="px-3 py-4">
                                                {
                                                    risk.kri_definitions.filter(
                                                        (kri) => kri.is_active,
                                                    ).length
                                                }
                                            </td>
                                            <td className="flex flex-wrap gap-2 px-3 py-4">
                                                <button
                                                    onClick={() =>
                                                        editRisk(risk)
                                                    }
                                                    type="button"
                                                    className="rounded-lg bg-dashboard-surface-low px-3 py-2 text-xs font-bold"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        openKri(risk.id)
                                                    }
                                                    type="button"
                                                    className="rounded-lg bg-dashboard-accent px-3 py-2 text-xs font-bold"
                                                >
                                                    Tambah KRI
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        deactivate(risk)
                                                    }
                                                    type="button"
                                                    className="rounded-lg px-3 py-2 text-xs font-bold text-red-700"
                                                >
                                                    <ShieldOff className="mr-1 inline h-3.5 w-3.5" />
                                                    Nonaktifkan
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {activeRisks.length === 0 && (
                                        <tr>
                                            <td
                                                className="px-3 py-8 text-center text-dashboard-muted"
                                                colSpan={5}
                                            >
                                                Belum ada risk type.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <h2 className="text-xl font-bold">KRI aktif</h2>
                        <p className="mt-1 text-sm text-dashboard-muted">
                            Daftar indikator berdasarkan risk type.
                        </p>
                        <div className="mt-5 grid gap-3 md:grid-cols-2">
                            {activeRisks.flatMap((risk) =>
                                risk.kri_definitions
                                    .filter((kri) => kri.is_active)
                                    .map((kri) => (
                                        <div
                                            className="dashboard-clay-inset flex items-center justify-between rounded-2xl bg-dashboard-surface-low p-4"
                                            key={kri.id}
                                        >
                                            <div>
                                                <p className="font-mono text-xs font-bold">
                                                    {kri.code}
                                                </p>
                                                <p className="mt-1 text-sm font-semibold">
                                                    {kri.name}
                                                </p>
                                                <p className="mt-1 text-xs text-dashboard-muted">
                                                    {risk.name} ·{' '}
                                                    {kri.unit || 'Tanpa unit'}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => editKri(kri)}
                                                    type="button"
                                                    className="rounded-lg bg-dashboard-surface px-2.5 py-1.5 text-[10px] font-bold"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        deactivateKriItem(kri)
                                                    }
                                                    type="button"
                                                    className="rounded-lg px-2.5 py-1.5 text-[10px] font-bold text-red-700"
                                                >
                                                    Nonaktifkan
                                                </button>
                                                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                                                    ACTIVE
                                                </span>
                                            </div>
                                        </div>
                                    )),
                            )}
                        </div>
                    </section>
                </div>
            </DashboardLayout>
            {modal && (
                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 backdrop-blur-sm sm:items-center">
                    <div className="w-full max-w-lg rounded-[28px] bg-dashboard-surface p-6 shadow-2xl dark:bg-[#22271f]">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold">
                                {modal === 'risk'
                                    ? editingRisk
                                        ? 'Edit Risk Type'
                                        : 'Tambah Risk Type'
                                    : editingKri
                                      ? 'Edit KRI'
                                      : 'Tambah KRI'}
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
                            <label className="grid gap-1.5 text-xs font-semibold">
                                Kode
                                <input
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-dashboard-accent"
                                    value={String(formData.code ?? '')}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            code: event.target.value.toUpperCase(),
                                        })
                                    }
                                />
                                {http.errors.code && (
                                    <span className="text-red-600">
                                        {String(http.errors.code)}
                                    </span>
                                )}
                            </label>
                            <label className="grid gap-1.5 text-xs font-semibold">
                                Nama
                                <input
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-dashboard-accent"
                                    value={String(formData.name ?? '')}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            name: event.target.value,
                                        })
                                    }
                                />
                                {http.errors.name && (
                                    <span className="text-red-600">
                                        {String(http.errors.name)}
                                    </span>
                                )}
                            </label>
                            {modal === 'risk' ? (
                                <label className="grid gap-1.5 text-xs font-semibold">
                                    Kategori
                                    <select
                                        className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                        value={String(formData.category)}
                                        onChange={(event) =>
                                            setFormData({
                                                ...formData,
                                                category: event.target.value,
                                            })
                                        }
                                    >
                                        <option value="product">Product</option>
                                        <option value="manajemen_investasi">
                                            Manajemen Investasi
                                        </option>
                                    </select>
                                </label>
                            ) : (
                                <>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Risk Type
                                        <select
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(
                                                formData.risk_type_id,
                                            )}
                                            onChange={(event) =>
                                                setFormData({
                                                    ...formData,
                                                    risk_type_id: Number(
                                                        event.target.value,
                                                    ),
                                                })
                                            }
                                        >
                                            {activeRisks.map((risk) => (
                                                <option
                                                    key={risk.id}
                                                    value={risk.id}
                                                >
                                                    {risk.code} — {risk.name}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                    <label className="grid gap-1.5 text-xs font-semibold">
                                        Unit
                                        <input
                                            className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                            value={String(formData.unit ?? '')}
                                            onChange={(event) =>
                                                setFormData({
                                                    ...formData,
                                                    unit: event.target.value,
                                                })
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
