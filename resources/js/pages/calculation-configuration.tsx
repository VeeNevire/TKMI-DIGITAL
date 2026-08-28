import { Head, useHttp } from '@inertiajs/react';
import { Calculator, Plus, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
    index as configurationIndex,
    storeRule,
    storeThreshold,
    storeWeight,
    storeWorkflowStep,
} from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type Option = { id: number; code: string; name: string };
type Rule = {
    id: number;
    kri_definition_id: number;
    kri_code: string;
    kri_name: string;
    formula_type: string;
    status: string;
};
type Version = { id: number; version: string; name: string };
type Weight = {
    id: number;
    regulatory_version_id: number;
    risk_type_id: number | null;
    factor_code: string | null;
    weight: string;
};
type Workflow = {
    id: number;
    regulatory_version_id: number;
    step_order: number;
    name: string;
    required_role: string;
    is_required: boolean;
};
type Configuration = {
    regulatory_versions: Version[];
    rules: Rule[];
    weights: Weight[];
    workflow_steps: Workflow[];
    risk_types: Option[];
};
type FormData = Record<string, string | number | boolean | null>;

const initialForm: FormData = {
    kri_definition_id: '',
    formula_type: 'RAW',
    effective_from: '',
    score: 1,
    min_value: '',
    max_value: '',
    rule_version_id: '',
    regulatory_version_id: '',
    risk_type_id: '',
    factor_code: '',
    weight: '',
    step_order: 1,
    name: '',
    required_role: 'super-admin',
    is_required: true,
};

export default function CalculationConfiguration() {
    const [configuration, setConfiguration] = useState<Configuration>({
        regulatory_versions: [],
        rules: [],
        weights: [],
        workflow_steps: [],
        risk_types: [],
    });
    const [form, setForm] = useState<FormData>(initialForm);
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

    function update(key: string, value: string | number | boolean) {
        setForm({ ...form, [key]: value });
    }
    function save(url: string, message: string, event: React.FormEvent) {
        event.preventDefault();
        http.setData(form);
        http.transform(() => form);
        http.post(url, {
            onSuccess: () => {
                setNotice(message);
                load();
                setTimeout(() => setNotice(''), 3000);
            },
        });
    }
    const kris = configuration.risk_types.flatMap(
        (risk) =>
            (risk as Option & { kri_definitions?: Option[] }).kri_definitions ??
            [],
    );

    return (
        <>
            <Head title="Calculation Configuration" />
            <DashboardLayout
                title="Calculation Configuration"
                subtitle="Rule engine, threshold, bobot, dan approval workflow"
            >
                <div className="grid gap-6">
                    {notice && (
                        <div className="rounded-2xl bg-dashboard-accent px-5 py-4 text-sm font-semibold text-[#354700]">
                            {notice}
                        </div>
                    )}
                    <div className="flex justify-end">
                        <button
                            onClick={load}
                            type="button"
                            className="dashboard-clay flex items-center gap-2 rounded-xl bg-dashboard-surface-low px-4 py-2.5 text-xs font-bold"
                        >
                            <RefreshCw className="h-4 w-4" /> Refresh
                        </button>
                    </div>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <div className="flex items-center gap-3">
                            <Calculator className="h-5 w-5 text-dashboard-accent" />
                            <div>
                                <h2 className="text-xl font-bold">
                                    Rule Version
                                </h2>
                                <p className="text-sm text-dashboard-muted">
                                    Atur formula dan threshold score KRI.
                                </p>
                            </div>
                        </div>
                        <form
                            className="mt-5 grid gap-3 md:grid-cols-4"
                            onSubmit={(event) =>
                                save(
                                    storeRule.url(),
                                    'Rule berhasil dibuat.',
                                    event,
                                )
                            }
                        >
                            <select
                                required
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                value={String(form.kri_definition_id)}
                                onChange={(event) =>
                                    update(
                                        'kri_definition_id',
                                        Number(event.target.value),
                                    )
                                }
                            >
                                <option value="">Pilih KRI</option>
                                {kris.map((kri) => (
                                    <option key={kri.id} value={kri.id}>
                                        {kri.code} — {kri.name}
                                    </option>
                                ))}
                            </select>
                            <select
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                value={String(form.formula_type)}
                                onChange={(event) =>
                                    update('formula_type', event.target.value)
                                }
                            >
                                <option>RAW</option>
                                <option>RATIO</option>
                                <option>STDDEV_RETURNS</option>
                                <option>BETA</option>
                            </select>
                            <input
                                required
                                type="date"
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                value={String(form.effective_from)}
                                onChange={(event) =>
                                    update('effective_from', event.target.value)
                                }
                            />
                            <button
                                disabled={http.processing}
                                className="flex items-center justify-center gap-2 rounded-xl bg-brand-charcoal px-4 py-3 text-xs font-bold text-white"
                            >
                                <Plus className="h-4 w-4" /> Simpan Rule
                            </button>
                        </form>
                        <div className="mt-5 grid gap-2">
                            {configuration.rules.map((rule) => (
                                <div
                                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-dashboard-surface-low p-4 text-sm"
                                    key={rule.id}
                                >
                                    <span>
                                        <b>{rule.kri_code}</b> · {rule.kri_name}
                                    </span>
                                    <span className="text-dashboard-muted">
                                        {rule.formula_type} · {rule.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <h2 className="text-xl font-bold">Threshold Band</h2>
                        <form
                            className="mt-5 grid gap-3 md:grid-cols-5"
                            onSubmit={(event) =>
                                save(
                                    storeThreshold.url(
                                        Number(form.rule_version_id),
                                    ),
                                    'Threshold berhasil dibuat.',
                                    event,
                                )
                            }
                        >
                            <select
                                required
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                value={String(form.rule_version_id)}
                                onChange={(event) =>
                                    update(
                                        'rule_version_id',
                                        Number(event.target.value),
                                    )
                                }
                            >
                                <option value="">Pilih Rule</option>
                                {configuration.rules.map((rule) => (
                                    <option key={rule.id} value={rule.id}>
                                        {rule.kri_code} · Rule #{rule.id}
                                    </option>
                                ))}
                            </select>
                            <input
                                required
                                type="number"
                                min="1"
                                max="5"
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                placeholder="Score"
                                value={String(form.score)}
                                onChange={(event) =>
                                    update('score', Number(event.target.value))
                                }
                            />
                            <input
                                type="number"
                                step="any"
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                placeholder="Min value"
                                value={String(form.min_value)}
                                onChange={(event) =>
                                    update('min_value', event.target.value)
                                }
                            />
                            <input
                                type="number"
                                step="any"
                                className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                placeholder="Max value"
                                value={String(form.max_value)}
                                onChange={(event) =>
                                    update('max_value', event.target.value)
                                }
                            />
                            <button className="rounded-xl bg-brand-charcoal px-4 py-3 text-xs font-bold text-white">
                                Simpan Threshold
                            </button>
                        </form>
                    </section>
                    <section className="grid gap-6 lg:grid-cols-2">
                        <div className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                            <h2 className="text-xl font-bold">
                                Weight Configuration
                            </h2>
                            <form
                                className="mt-5 grid gap-3"
                                onSubmit={(event) =>
                                    save(
                                        storeWeight.url(),
                                        'Bobot berhasil dibuat.',
                                        event,
                                    )
                                }
                            >
                                <select
                                    required
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                    value={String(form.regulatory_version_id)}
                                    onChange={(event) =>
                                        update(
                                            'regulatory_version_id',
                                            Number(event.target.value),
                                        )
                                    }
                                >
                                    <option value="">
                                        Pilih Regulatory Version
                                    </option>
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
                                <input
                                    required
                                    type="number"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    placeholder="Weight 0 - 1"
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                    value={String(form.weight)}
                                    onChange={(event) =>
                                        update('weight', event.target.value)
                                    }
                                />
                                <button className="rounded-xl bg-brand-charcoal px-4 py-3 text-xs font-bold text-white">
                                    Simpan Bobot
                                </button>
                            </form>
                            <div className="mt-4 grid gap-2">
                                {configuration.weights.map((weight) => (
                                    <div
                                        className="rounded-xl bg-dashboard-surface-low p-3 text-xs"
                                        key={weight.id}
                                    >
                                        Version #{weight.regulatory_version_id}{' '}
                                        · {weight.weight}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                            <h2 className="text-xl font-bold">Workflow Step</h2>
                            <form
                                className="mt-5 grid gap-3"
                                onSubmit={(event) =>
                                    save(
                                        storeWorkflowStep.url(),
                                        'Workflow step berhasil dibuat.',
                                        event,
                                    )
                                }
                            >
                                <select
                                    required
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                    value={String(form.regulatory_version_id)}
                                    onChange={(event) =>
                                        update(
                                            'regulatory_version_id',
                                            Number(event.target.value),
                                        )
                                    }
                                >
                                    <option value="">
                                        Pilih Regulatory Version
                                    </option>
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
                                <div className="grid grid-cols-2 gap-3">
                                    <input
                                        required
                                        type="number"
                                        min="1"
                                        placeholder="Urutan"
                                        className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                        value={String(form.step_order)}
                                        onChange={(event) =>
                                            update(
                                                'step_order',
                                                Number(event.target.value),
                                            )
                                        }
                                    />
                                    <input
                                        required
                                        placeholder="Nama step"
                                        className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                        value={String(form.name)}
                                        onChange={(event) =>
                                            update('name', event.target.value)
                                        }
                                    />
                                </div>
                                <input
                                    required
                                    placeholder="Required role"
                                    className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                    value={String(form.required_role)}
                                    onChange={(event) =>
                                        update(
                                            'required_role',
                                            event.target.value,
                                        )
                                    }
                                />
                                <button className="rounded-xl bg-brand-charcoal px-4 py-3 text-xs font-bold text-white">
                                    Simpan Workflow
                                </button>
                            </form>
                            <div className="mt-4 grid gap-2">
                                {configuration.workflow_steps.map((step) => (
                                    <div
                                        className="rounded-xl bg-dashboard-surface-low p-3 text-xs"
                                        key={step.id}
                                    >
                                        {step.step_order}. {step.name} ·{' '}
                                        {step.required_role}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </DashboardLayout>
        </>
    );
}
