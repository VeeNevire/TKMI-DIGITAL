import { factors } from './dashboardData';

function scoreColor(score: number) {
    if (score <= 1.25) {
        return 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400';
    }

    if (score <= 1.5) {
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400';
    }

    return 'bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400';
}

export default function FactorTable() {
    return (
        <table className="w-full text-sm">
            <thead>
                <tr className="text-left text-xs tracking-wider text-gray-500 uppercase dark:text-gray-400">
                    <th className="pb-3 font-medium">Faktor</th>
                    <th className="pb-3 font-medium">Skor</th>
                    <th className="pb-3 font-medium">Bobot</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {factors.map((factor) => (
                    <tr key={factor.key}>
                        <td className="py-3 font-medium text-gray-900 dark:text-gray-100">
                            {factor.label}
                        </td>
                        <td className="py-3">
                            <span
                                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${scoreColor(factor.score)}`}
                            >
                                {factor.score.toFixed(2)}
                            </span>
                        </td>
                        <td className="py-3 text-gray-500 dark:text-gray-400">
                            {factor.weight}%
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}