import { Head, useHttp } from '@inertiajs/react';
import { Calculator, Check, Play, Send } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { index as configurationIndex } from '@/actions/App/Http/Controllers/Api/AdminConfigurationController';
import {
    approve,
    calculate,
    index as assessmentIndex,
    store,
    submit,
} from '@/actions/App/Http/Controllers/Api/AssessmentController';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type Period = { id: number; name: string; starts_at: string; ends_at: string };
type Assessment = {
    id: number;
    assessment_period_id: number;
    status: string;
    score: number | null;
    rating: string | null;
    created_at: string;
};
type FormData = { assessment_period_id: number | string };

export default function AssessmentPage() {
    const [periods, setPeriods] = useState<Period[]>([]);
    const [assessments, setAssessments] = useState<Assessment[]>([]);
    const [message, setMessage] = useState('');
    const didLoad = useRef(false);
    const configHttp = useHttp<
        Record<string, never>,
        { assessment_periods: Period[] }
    >({});
    const assessmentHttp = useHttp<FormData, Assessment[]>({
        assessment_period_id: '',
    });
    const load = useCallback(() => {
        configHttp.get(configurationIndex.url(), {
            onSuccess: (response) => setPeriods(response.assessment_periods),
        });
        assessmentHttp.get(assessmentIndex.url(), {
            onSuccess: (response) => setAssessments(response),
        });
    }, [configHttp, assessmentHttp]);
    useEffect(() => {
        if (didLoad.current) {
            return;
        }

        didLoad.current = true;
        load();
    }, [load]);
    function create(event: React.FormEvent) {
        event.preventDefault();
        assessmentHttp.post(store.url(), {
            onSuccess: () => {
                setMessage('Assessment dibuat.');
                load();
            },
        });
    }
    function action(url: string, success: string) {
        assessmentHttp.post(url, {
            onSuccess: () => {
                setMessage(success);
                load();
            },
        });
    }

    return (
        <>
            <Head title="Assessment & Calculation" />
            <DashboardLayout
                title="Assessment & Calculation"
                subtitle="Create, calculate, submit, approve, dan lock assessment"
            >
                <div className="grid gap-6">
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <div className="flex items-center gap-3">
                            <Calculator className="h-5 w-5 text-dashboard-accent" />
                            <div>
                                <h2 className="text-xl font-bold">
                                    Create Assessment
                                </h2>
                                <p className="text-sm text-dashboard-muted">
                                    Pilih periode yang sudah dikonfigurasi.
                                </p>
                            </div>
                        </div>
                        {message && (
                            <p className="mt-4 rounded-xl bg-dashboard-accent px-4 py-3 text-sm font-semibold text-[#354700]">
                                {message}
                            </p>
                        )}
                        <form
                            className="mt-6 flex flex-wrap gap-3"
                            onSubmit={create}
                        >
                            <select
                                required
                                className="min-w-64 rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm"
                                value={String(
                                    assessmentHttp.data.assessment_period_id,
                                )}
                                onChange={(event) =>
                                    assessmentHttp.setData(
                                        'assessment_period_id',
                                        Number(event.target.value),
                                    )
                                }
                            >
                                <option value="">
                                    Pilih assessment period
                                </option>
                                {periods.map((period) => (
                                    <option key={period.id} value={period.id}>
                                        {period.name} · {period.ends_at}
                                    </option>
                                ))}
                            </select>
                            <button
                                disabled={assessmentHttp.processing}
                                type="submit"
                                className="rounded-xl bg-brand-charcoal px-5 py-3 text-xs font-bold text-white"
                            >
                                Create Assessment
                            </button>
                        </form>
                    </section>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                        <h2 className="text-xl font-bold">
                            Assessment Register
                        </h2>
                        <div className="mt-5 grid gap-3">
                            {assessments.map((item) => (
                                <div
                                    className="dashboard-clay-inset flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-dashboard-surface-low p-4"
                                    key={item.id}
                                >
                                    <div>
                                        <p className="font-mono text-xs font-bold">
                                            Assessment #{item.id}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold">
                                            Period #{item.assessment_period_id}
                                        </p>
                                        <p className="mt-1 text-xs text-dashboard-muted">
                                            Score: {item.score ?? '—'} ·{' '}
                                            {item.rating ?? 'belum dihitung'}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-full bg-dashboard-accent px-3 py-1 text-[10px] font-bold uppercase">
                                            {item.status}
                                        </span>
                                        {['draft', 'calculated'].includes(
                                            item.status,
                                        ) && (
                                            <button
                                                onClick={() =>
                                                    action(
                                                        calculate.url(item.id),
                                                        'Assessment berhasil dihitung.',
                                                    )
                                                }
                                                type="button"
                                                className="rounded-lg bg-dashboard-accent px-3 py-2 text-[10px] font-bold"
                                            >
                                                <Play className="mr-1 inline h-3 w-3" />
                                                Calculate
                                            </button>
                                        )}
                                        {item.status === 'calculated' && (
                                            <button
                                                onClick={() =>
                                                    action(
                                                        submit.url(item.id),
                                                        'Assessment dikirim untuk approval.',
                                                    )
                                                }
                                                type="button"
                                                className="rounded-lg bg-brand-charcoal px-3 py-2 text-[10px] font-bold text-white"
                                            >
                                                <Send className="mr-1 inline h-3 w-3" />
                                                Submit
                                            </button>
                                        )}
                                        {item.status === 'submitted' && (
                                            <button
                                                onClick={() =>
                                                    action(
                                                        approve.url(item.id),
                                                        'Assessment approved dan locked.',
                                                    )
                                                }
                                                type="button"
                                                className="rounded-lg bg-emerald-600 px-3 py-2 text-[10px] font-bold text-white"
                                            >
                                                <Check className="mr-1 inline h-3 w-3" />
                                                Approve
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {!assessments.length && (
                                <p className="py-8 text-center text-sm text-dashboard-muted">
                                    Belum ada assessment.
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            </DashboardLayout>
        </>
    );
}
