import { Head, useHttp } from '@inertiajs/react';
import { BrainCircuit, FlaskConical, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { index as assessmentIndex } from '@/actions/App/Http/Controllers/Api/AssessmentController';
import {
    analyze,
    run as runStress,
} from '@/actions/App/Http/Controllers/Api/StressTestController';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type Assessment = { id: number; status: string; score: number | null; rating: string | null };
type StressResult = { base_score: number; stress_score: number; score_delta: number; rating: string; assessment_unchanged: boolean };
type StressResponse = { result?: StressResult };
type Analysis = { summary: string; recommendations: string[]; mode: string; provider_configured: boolean };
type Form = { risk_score_delta: Record<string, number>; factor_score_delta: Record<string, number> };

const risks = ['MARKET', 'LIQUIDITY', 'CREDIT', 'CONCENTRATION', 'OPERATIONAL', 'LEGAL', 'COMPLIANCE', 'REPUTATION', 'STRATEGIC', 'INVESTMENT'];

export default function StressAi() {
    const [assessments, setAssessments] = useState<Assessment[]>([]);
    const [assessmentId, setAssessmentId] = useState('');
    const [stress, setStress] = useState<StressResult>();
    const [analysis, setAnalysis] = useState<Analysis>();
    const [message, setMessage] = useState('');
    const didLoad = useRef(false);
    const http = useHttp<Form, StressResponse>({ risk_score_delta: { MARKET: 0.8, LIQUIDITY: 1 }, factor_score_delta: {} });
    const listHttp = useHttp<Record<string, never>, Assessment[]>({});
    const aiHttp = useHttp<Record<string, never>, Analysis>({});

    const load = useCallback(() => {
        listHttp.get(assessmentIndex.url(), { onSuccess: setAssessments });
    }, [listHttp]);

    useEffect(() => {
        if (!didLoad.current) {
            didLoad.current = true;
            load();
        }
    }, [load]);

    const selected = assessments.find((item) => String(item.id) === assessmentId);
    function setDelta(code: string, value: number) {
        http.setData('risk_score_delta', { ...http.data.risk_score_delta, [code]: value });
    }
    function submitStress(event: React.FormEvent) {
        event.preventDefault();

        if (!assessmentId) {
            setMessage('Pilih assessment yang sudah dihitung terlebih dahulu.');

            return;
        }

        http.post(runStress.url(Number(assessmentId)), { onSuccess: (response) => {
 setStress(response.result); setMessage('Stress test tersimpan sebagai histori simulasi.'); 
} });
    }
    function generateAnalysis() {
        if (!assessmentId) {
            setMessage('Pilih assessment terlebih dahulu.');

            return;
        }

        aiHttp.post(analyze.url(Number(assessmentId)), { onSuccess: setAnalysis });
    }

    return (
        <>
            <Head title="Stress Test & AI Analyst" />
            <DashboardLayout title="Stress Test & AI Analyst" subtitle="Sandbox simulation dan risk summary berbasis hasil assessment">
                <div className="mb-6 dashboard-clay rounded-[28px] bg-dashboard-surface p-5 sm:p-7 dark:bg-[#22271f]">
                    <label className="grid max-w-xl gap-2 text-xs font-bold text-dashboard-ink dark:text-white/85">Assessment sumber
                        <select value={assessmentId} onChange={(event) => {
 setAssessmentId(event.target.value); setStress(undefined); setAnalysis(undefined); 
}} className="rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 py-3 text-sm text-dashboard-ink shadow-sm outline-none transition-colors focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:focus:border-dashboard-accent">
                            <option value="">Pilih assessment</option>
                            {assessments.filter((item) => ['calculated', 'submitted', 'locked'].includes(item.status)).map((item) => <option key={item.id} value={item.id}>Assessment #{item.id} · {item.status} · score {item.score ?? '—'}</option>)}
                        </select>
                    </label>
                    {!selected && <p className="mt-3 text-sm text-dashboard-muted">Kalkulasikan assessment dari menu Assessment & Calculation agar bisa dianalisis.</p>}
                </div>
                {message && <p className="mb-6 rounded-xl bg-dashboard-accent px-4 py-3 text-sm font-semibold text-[#354700]">{message}</p>}
                <div className="grid gap-6 lg:grid-cols-2">
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-6 sm:p-8 dark:bg-[#22271f]">
                        <div className="flex items-center gap-3"><FlaskConical className="h-6 w-6 text-dashboard-accent" /><div><h2 className="text-xl font-bold">Stress Test Sandbox</h2><p className="text-sm text-dashboard-muted">Simulasi tidak mengubah assessment resmi.</p></div></div>
                        <form className="mt-7 grid gap-5" onSubmit={submitStress}>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {risks.map((code) => <label key={code} className="grid gap-2 text-xs font-bold tracking-wide text-dashboard-muted uppercase dark:text-white/60"><span>{code.replace('_', ' ')} delta</span><input aria-label={code + ' delta'} type="number" step="0.1" value={http.data.risk_score_delta[code] ?? 0} onChange={(event) => setDelta(code, Number(event.target.value))} className="h-11 rounded-xl border border-dashboard-outline/40 bg-dashboard-surface-low px-3 text-sm font-semibold tracking-normal text-dashboard-ink shadow-sm outline-none transition-colors focus:border-dashboard-accent focus:ring-2 focus:ring-dashboard-accent/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white" /></label>)}
                            </div>
                            <button disabled={http.processing || !selected} type="submit" className="mt-1 rounded-xl bg-brand-charcoal px-5 py-3 text-xs font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-dashboard-accent dark:text-[#263000]">{http.processing ? 'Running…' : 'Run Stress Test'}</button>
                        </form>
                        {stress && <div className="mt-6 rounded-2xl bg-amber-100 p-4 text-sm text-amber-900">Base {stress.base_score.toFixed(2)} → Stress {stress.stress_score.toFixed(2)} ({stress.score_delta >= 0 ? '+' : ''}{stress.score_delta.toFixed(2)}), rating {stress.rating}. Assessment resmi tidak berubah.</div>}
                    </section>
                    <section className="dashboard-clay rounded-[28px] bg-dashboard-surface p-6 sm:p-8 dark:bg-[#22271f]">
                        <div className="flex items-center gap-3"><BrainCircuit className="h-6 w-6 text-dashboard-accent" /><div><h2 className="text-xl font-bold">AI Risk Analyst</h2><p className="text-sm text-dashboard-muted">Ringkasan deterministic; siap ditingkatkan ke provider AI.</p></div></div>
                        <div className="mt-7 rounded-2xl bg-dashboard-surface-low p-5"><ShieldCheck className="h-6 w-6 text-emerald-600" /><h3 className="mt-4 font-semibold">{analysis ? analysis.mode : 'Analisis hasil kalkulasi'}</h3><p className="mt-2 text-sm leading-6 text-dashboard-muted">{analysis?.summary ?? 'Analyst membaca KRI, risk result, rating, dan action-plan trigger tanpa mengubah score assessment.'}</p>{analysis && <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-dashboard-muted">{analysis.recommendations.map((item) => <li key={item}>{item}</li>)}</ul>}</div>
                        <button disabled={aiHttp.processing || !selected} onClick={generateAnalysis} type="button" className="mt-5 rounded-xl bg-dashboard-accent px-5 py-3 text-xs font-bold disabled:opacity-50">{aiHttp.processing ? 'Menganalisis…' : 'Generate Risk Summary'}</button>
                    </section>
                </div>
            </DashboardLayout>
        </>
    );
}
