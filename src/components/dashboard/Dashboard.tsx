import React, { useState, useEffect } from 'react';
import { generateMockData } from '../../utils/mockData';
import { calculateScore } from '../../utils/scoring';
import type { FootData, HealthScore } from '../../types';
import { HeatmapDisplay } from './HeatmapDisplay';
import { ScoreCard } from './ScoreCard';
import { TrendChart } from './TrendChart';
import { Play, Pause, RefreshCw } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const [data, setData] = useState<FootData | null>(null);
    const [score, setScore] = useState<HealthScore | null>(null);
    const [history, setHistory] = useState<(HealthScore & { time: string })[]>([]);
    const [isSimulating, setIsSimulating] = useState(false);

    // Initial load
    useEffect(() => {
        handleUpdate();
    }, []);

    // Simulation loop
    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isSimulating) {
            interval = setInterval(() => {
                handleUpdate();
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isSimulating]);

    const handleUpdate = () => {
        const newData = generateMockData();
        const newScore = calculateScore(newData);

        setData(newData);
        setScore(newScore);

        // Update history
        const now = new Date();
        const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

        setHistory(prev => {
            const newHistory = [...prev, { ...newScore, time: timeStr }];
            // Keep last 30 points for better trend visualization
            if (newHistory.length > 30) return newHistory.slice(1);
            return newHistory;
        });
    };

    if (!data || !score) return <div>Loading...</div>;

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">健やかウォーク</h1>
                    <p className="text-slate-500">リアルタイム インソール センサー分析</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setIsSimulating(!isSimulating)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isSimulating
                            ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                            }`}
                    >
                        {isSimulating ? <><Pause size={18} /> 分析停止</> : <><Play size={18} /> 分析開始</>}
                    </button>
                    <button
                        onClick={handleUpdate}
                        className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200"
                        title="データを更新"
                    >
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            <ScoreCard score={score} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="w-full">
                    <HeatmapDisplay data={data} />
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col h-full">
                    <h3 className="text-lg font-semibold text-slate-700 mb-4">過去のトレンド分析</h3>
                    <div className="flex-1 min-h-[250px]">
                        <TrendChart history={history} />
                    </div>
                    <p className="text-xs text-slate-400 mt-4 text-center italic">
                        ※ 分析を開始すると、歩行データの推移がリアルタイムに表示されます。
                    </p>
                </div>
            </div>
        </div>
    );
};
