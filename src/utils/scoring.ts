import type { FootData, HealthScore } from '../types';

export const calculateScore = (data: FootData): HealthScore => {
    const sumPressure = (points: any[]) => points.reduce((acc, p) => acc + p.value, 0);

    const leftTotal = sumPressure(data.left);
    const rightTotal = sumPressure(data.right);
    const grandTotal = leftTotal + rightTotal;

    if (grandTotal === 0) {
        return {
            total: 0,
            balance: 50,
            stability: 0,
            posture: 'Good',
            advice: ['データが検出されていません。インソールを正しく装着してください。']
        };
    }

    // 1. Balance Score (Left/Right weight distribution)
    const leftTarget = 50;
    const leftActual = (leftTotal / grandTotal) * 100;
    const balanceScore = Math.max(0, 100 - Math.abs(leftTarget - leftActual) * 4);

    // 2. Stability (Simplified for now: based on variability or centeredness)
    // Let's look at Arch vs Heel/Ball ratio to guess stability
    const getZoneTotal = (points: any[], minY: number, maxY: number) =>
        sumPressure(points.filter(p => p.y >= minY && p.y <= maxY));

    const leftHeel = getZoneTotal(data.left, 70, 100);
    const rightHeel = getZoneTotal(data.right, 70, 100);
    const leftBall = getZoneTotal(data.left, 20, 45);
    const rightBall = getZoneTotal(data.right, 20, 45);
    const leftToes = getZoneTotal(data.left, 0, 20);
    const rightToes = getZoneTotal(data.right, 0, 20);
    const leftArch = getZoneTotal(data.left, 45, 70);
    const rightArch = getZoneTotal(data.right, 45, 70);

    const totalHeel = leftHeel + rightHeel;
    const totalBall = leftBall + rightBall;
    const totalToes = leftToes + rightToes;
    const totalArch = leftArch + rightArch;

    // Stability heuristic: Arch should have some pressure but not too much (indicates flat/high arch)
    // For this demo, let's say stability is better if heel and ball are dominant
    const stabilityBase = 85;
    const stabilityPenalty = Math.abs((totalHeel / grandTotal) - 0.4) * 50; // Heel should be ~40%
    const stabilityScore = Math.max(0, Math.min(100, stabilityBase - stabilityPenalty));

    // 3. Posture & Advice
    const adviceList: string[] = [];
    let posture: HealthScore['posture'] = 'Good';

    // Balance Advice
    if (leftActual > 55) {
        posture = 'Leaning Left';
        adviceList.push(`【左右バランス】左足に重心が偏っています（左 ${leftActual.toFixed(1)}%）。`);
    } else if (leftActual < 45) {
        posture = 'Leaning Right';
        adviceList.push(`【左右バランス】右足に重心が偏っています（右 ${(100 - leftActual).toFixed(1)}%）。`);
    } else {
        adviceList.push('【左右バランス】理想的な重心バランスです。');
    }

    // Heel/Toe Advice
    const heelRatio = (totalHeel / grandTotal) * 100;
    const toeRatio = (totalToes / grandTotal) * 100;

    if (heelRatio > 60) {
        posture = 'Heel Heavy';
        adviceList.push('【重心位置】かかとに過剰な重みがかかっています。少し前傾姿勢を意識しましょう。');
    } else if (toeRatio > 25) {
        posture = 'Toe Heavy';
        adviceList.push('【重心位置】つま先に力が入っています。リラックスして歩き出しましょう。');
    } else {
        adviceList.push('【重心位置】前後バランスも安定しています。');
    }

    // Flat foot / Arch check
    const archRatio = (totalArch / grandTotal) * 100;
    if (archRatio > 15) {
        adviceList.push('【土踏まず】土踏まずへの圧力が高いです。扁平足気味の可能性があります。');
    }

    const totalScore = Math.floor((balanceScore * 0.6) + (stabilityScore * 0.4));

    return {
        total: totalScore,
        balance: Math.floor(balanceScore),
        stability: Math.floor(stabilityScore),
        posture,
        advice: adviceList
    };
};
