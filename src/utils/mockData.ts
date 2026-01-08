import type { FootData, PressurePoint } from './types';

// More detailed sensor zones (approx % coordinates for a standard foot)
const SENSOR_ZONES = [
    { name: 'big_toe', x: 20, y: 15, radius: 10 },
    { name: 'other_toes', x: 60, y: 15, radius: 25 },
    { name: 'ball', x: 50, y: 35, radius: 25 },
    { name: 'arch', x: 50, y: 60, radius: 15 },
    { name: 'heel', x: 50, y: 85, radius: 20 },
];

export const generateMockData = (): FootData => {
    const generatePoints = (): PressurePoint[] => {
        const points: PressurePoint[] = [];
        let idCount = 0;

        // Generate a denser grid of points (e.g., 6 x 15 grid)
        // But only keep those that are "near" the sensor zones
        for (let ix = 0; ix <= 10; ix++) {
            for (let iy = 0; iy <= 20; iy++) {
                const px = ix * 10;
                const py = iy * 5;

                // Check if this point is within any foot zone (simple circle check)
                const inZone = SENSOR_ZONES.some(zone => {
                    const dx = px - zone.x;
                    const dy = py - zone.y;
                    // Adjust distance check to be more elongated for foot shape
                    return (dx * dx) / 1 + (dy * dy) / 4 < zone.radius * zone.radius;
                });

                if (inZone || (px > 20 && px < 80 && py > 20 && py < 90)) {
                    // Randomize pressure based on zone and a global "walking" state
                    const zoneValue = Math.random() > 0.3 ? Math.floor(Math.random() * 300) : 0;

                    // Add some "hot spots"
                    const isHeel = py > 80;
                    const isBall = py > 25 && py < 45;
                    const boost = (isHeel || isBall) ? Math.random() * 200 : 0;

                    points.push({
                        id: `p-${idCount++}`,
                        x: px + (Math.random() * 4 - 2), // Add tiny jitter
                        y: py + (Math.random() * 2 - 1),
                        value: Math.min(zoneValue + boost, 1024)
                    });
                }
            }
        }
        return points;
    };

    return {
        left: generatePoints(),
        right: generatePoints(),
        timestamp: Date.now(),
    };
};
