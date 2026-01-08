import React from 'react';
import type { HealthScore } from '../../types';
import { Activity, TrendingUp, AlertCircle } from 'lucide-react';

interface Props {
    score: HealthScore;
}

export const ScoreCard: React.FC<Props> = ({ score }) => {
    const getScoreColor = (val: number) => {
        if (val >= 80) return 'text-green-500';
        if (val >= 60) return 'text-yellow-500';
        return 'text-red-500';
    };

    const POSTURE_MAP: Record<string, string> = {
        'Good': '良好',
        'Leaning Left': '左荷重気味',
        'Leaning Right': '右荷重気味',
        'Heel Heavy': 'かかと重心',
        'Toe Heavy': 'つま先重心'
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Main Score */}
            <div className="col-span-1 md:col-span-1 bg-brand-900 text-white rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="relative z-10 flex flex-col items-center">
                    <span className="text-brand-100 text-sm font-medium uppercase tracking-wider mb-2">総合健康スコア</span>
                    <span className="text-6xl font-bold">{score.total}</span>
                    <span className="text-brand-100 text-sm mt-2">/ 100点</span>
                </div>
                {/* Decor */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-500 rounded-full opacity-20 blur-2xl"></div>
            </div>

            {/* Metrics */}
            <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <Activity size={18} />
                        <span className="text-sm font-medium">左右バランス</span>
                    </div>
                    <div>
                        <div className="flex justify-between items-end mb-1">
                            <span className="text-2xl font-bold text-slate-800">{score.balance}</span>
                            <span className="text-xs text-slate-400 mb-1">/ 100</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${getScoreColor(score.balance).replace('text-', 'bg-')}`}
                                style={{ width: `${score.balance}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <TrendingUp size={18} />
                        <span className="text-sm font-medium">安定性</span>
                    </div>
                    <div>
                        <div className="flex justify-between items-end mb-1">
                            <span className="text-2xl font-bold text-slate-800">{score.stability}</span>
                            <span className="text-xs text-slate-400 mb-1">/ 100</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${getScoreColor(score.stability).replace('text-', 'bg-')}`}
                                style={{ width: `${score.stability}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                <div className="col-span-2 bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                    <AlertCircle className="text-blue-500 shrink-0 mt-0.5" size={20} />
                    <div>
                        <h4 className="font-semibold text-blue-900 text-sm mb-1">分析結果: {POSTURE_MAP[score.posture] || score.posture}</h4>
                        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                            {score.advice.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
