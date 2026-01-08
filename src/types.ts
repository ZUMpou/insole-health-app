export interface PressurePoint {
    id: string;
    x: number; // 0-100 position on insole
    y: number; // 0-100 position on insole
    value: number; // 0-1024 pressure value
}

export interface FootData {
    left: PressurePoint[];
    right: PressurePoint[];
    timestamp: number;
}

export interface HealthScore {
    total: number; // 0-100
    balance: number; // 0-100 (Left/Right balance)
    stability: number; // 0-100
    posture: 'Good' | 'Leaning Left' | 'Leaning Right' | 'Heel Heavy' | 'Toe Heavy';
    advice: string[];
}
