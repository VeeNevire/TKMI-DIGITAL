export type Kpi = {
    key: string;
    label: string;
    value: number;
    decimals: number;
    delta?: string;
    deltaType?: 'up' | 'down' | 'neutral';
    note: string;
};

export const kpis: Kpi[] = [
    {
        key: 'composite',
        label: 'TKMI Composite Score',
        value: 1.1225,
        decimals: 4,
        delta: '-0.07',
        deltaType: 'down',
        note: 'vs Q2 2026',
    },
    {
        key: 'inherent',
        label: 'Inherent Risk',
        value: 1.15,
        decimals: 2,
        delta: '+0.05',
        deltaType: 'up',
        note: 'Moderate',
    },
    {
        key: 'kpmr',
        label: 'KPMR',
        value: 1.08,
        decimals: 2,
        delta: '-0.03',
        deltaType: 'down',
        note: 'Rating 1',
    },
    {
        key: 'action',
        label: 'Action Plan',
        value: 0,
        decimals: 0,
        note: 'Tidak ada yang terbuka',
    },
];

export type TrendPoint = {
    label: string;
    score: number;
};

export const trend: TrendPoint[] = [
    { label: 'Q3 2025', score: 1.31 },
    { label: 'Q4 2025', score: 1.27 },
    { label: 'Q1 2026', score: 1.24 },
    { label: 'Q2 2026', score: 1.19 },
    { label: 'Q3 2026', score: 1.12 },
];

export type Risk = {
    key: string;
    label: string;
    score: number;
};

export const risks: Risk[] = [
    { key: 'credit', label: 'Credit Risk', score: 1.6 },
    { key: 'liquidity', label: 'Liquidity Risk', score: 1.5 },
    { key: 'market', label: 'Market Risk', score: 1.2 },
    { key: 'strategic', label: 'Strategic Risk', score: 1.1 },
    { key: 'operational', label: 'Operational Risk', score: 1.0 },
    { key: 'legal', label: 'Legal & Compliance', score: 0.8 },
];

export type Factor = {
    key: string;
    label: string;
    score: number;
    weight: number;
};

export const factors: Factor[] = [
    {
        key: 'capital',
        label: 'Capital & Earnings',
        score: 1.1,
        weight: 40,
    },
    {
        key: 'asset',
        label: 'Asset Quality & Liquidity',
        score: 1.25,
        weight: 30,
    },
    {
        key: 'management',
        label: 'Management & Operations',
        score: 1.05,
        weight: 20,
    },
    {
        key: 'market',
        label: 'Market & Macro',
        score: 1.15,
        weight: 10,
    },
];

export type AlertItem = {
    key: string;
    title: string;
    status: 'On Track' | 'Overdue' | 'Completed';
    due: string;
};

export const alerts: AlertItem[] = [
    {
        key: 'kyc',
        title: 'Perbarui dokumen KYC untuk fund strategis',
        status: 'On Track',
        due: '12 Sep 2026',
    },
    {
        key: 'liquidity',
        title: 'Penyesuaian threshold likuiditas sesuai KRI 4.2',
        status: 'Overdue',
        due: '28 Agu 2026',
    },
    {
        key: 'stress',
        title: 'Finalisasi stress test skenario Severe Market',
        status: 'Completed',
        due: '15 Agu 2026',
    },
];