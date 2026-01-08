import React from 'react';
import type { FootData, PressurePoint } from '../../types';

interface Props {
    data: FootData;
}

const FootShape = ({ side, points }: { side: 'left' | 'right', points: PressurePoint[] }) => {
    const isLeft = side === 'left';
    const clipId = `foot-clip-${side}`;

    // Common Path Data
    const bodyPath = "M 45,310 C 20,310 15,280 20,190 C 22,150 15,100 18,75 Q 30,25 60,25 Q 90,35 112,85 C 118,100 115,190 100,260 C 90,300 70,310 45,310 Z";

    // Toe Paths (relative to their specific g translations)
    const bigToePath = "M 10,65 L 10,40 C -5,40 0,5 18,0 C 35,-5 40,15 35,40 L 35,65 Z";
    const indexToePath = "M 5,65 L 5,35 C 0,35 0,5 10,2 C 20,0 20,35 15,35 L 15,65 Z";
    const middleToePath = "M 3,60 L 3,32 C -2,32 -2,5 8,5 C 18,5 18,32 13,32 L 13,60 Z";
    const ringToePath = "M 2,30 C -2,30 0,8 8,8 C 16,8 14,30 10,30 L 2,30 Z";
    const pinkyToePath = "M 0,25 C -3,25 -2,8 5,8 C 12,8 10,25 6,25 L 0,25 Z";

    return (
        <div style={{ width: '140px', height: '320px', position: 'relative' }}>
            {/* Label */}
            <div className="absolute -top-6 w-full text-center text-slate-500 font-bold text-lg">
                {side === 'left' ? '左' : '右'}
            </div>

            {/* SVG Illustration - Default is RIGHT FOOT BASE (Dorsal/Top View) */}
            <svg
                viewBox="0 -30 140 350"
                width="100%"
                height="100%"
                className="drop-shadow-sm"
                preserveAspectRatio="xMidYMid meet"
            >
                <defs>
                    {/* Skin Gradient - Global units */}
                    <radialGradient id="footVolume" cx="70" cy="180" r="220" fx="50" fy="120" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffedd6" />
                        <stop offset="60%" stopColor="#efd3c0" />
                        <stop offset="100%" stopColor="#e3bca5" />
                    </radialGradient>

                    {/* Nail Gradient */}
                    <linearGradient id="nailGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#fff5eb" />
                        <stop offset="100%" stopColor="#f5e0d0" />
                    </linearGradient>

                    {/* Heat Blur Filter */}
                    <filter id="heatBlur">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
                    </filter>

                    {/* 
                        CLIP PATH: Defines exactly where heat colors can appear.
                        Must include all fill areas (Body + Toes).
                    */}
                    <clipPath id={clipId}>
                        <path d={bodyPath} />
                        <g transform="translate(5, -5)"><path d={bigToePath} /></g>
                        <g transform="translate(42, -10)"><path d={indexToePath} /></g>
                        <g transform="translate(64, -5)"><path d={middleToePath} /></g>
                        <g transform="translate(84, 30)"><path d={ringToePath} /></g>
                        <g transform="translate(102, 55)"><path d={pinkyToePath} /></g>
                    </clipPath>
                </defs>

                {/* 
                    Main Rendering Group
                    If side is left, we scale X by -1 and translate X by 140 to mirror it perfectly.
                */}
                <g transform={isLeft ? "scale(-1, 1) translate(-140, 0)" : ""}>
                    {/* LAYER 1: MAIN BODY FILL */}
                    <g fill="url(#footVolume)" stroke="none">
                        <path d={bodyPath} />
                    </g>

                    {/* LAYER 2: TOE GROUPS */}
                    <g transform="translate(5, -5)">
                        <path fill="url(#footVolume)" d={bigToePath} />
                        <path fill="url(#nailGradient)" stroke="#dcbba5" strokeWidth="1" d="M 14,8 C 14,3 30,3 30,8 L 30,22 C 30,26 14,26 14,22 Z" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1.5" strokeLinecap="round" d="M 10,55 L 10,40 C -5,40 0,5 18,0 C 35,-5 40,15 35,40 L 35,55" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1" opacity="0.3" d="M 35,40 Q 38,45 42,38" />
                    </g>

                    <g transform="translate(42, -10)">
                        <path fill="url(#footVolume)" d={indexToePath} />
                        <path fill="url(#nailGradient)" stroke="#dcbba5" strokeWidth="1" d="M 5,8 C 5,6 15,6 15,8 L 15,16 C 15,18 5,18 5,16 Z" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1.5" strokeLinecap="round" d="M 5,50 L 5,35 C 0,35 0,5 10,2 C 20,0 20,35 15,35 L 15,50" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1" opacity="0.3" d="M 15,35 Q 18,38 22,32" />
                    </g>

                    <g transform="translate(64, -5)">
                        <path fill="url(#footVolume)" d={middleToePath} />
                        <path fill="url(#nailGradient)" stroke="#dcbba5" strokeWidth="1" d="M 3,10 C 3,8 13,8 13,10 L 13,16 C 13,18 3,18 3,16 Z" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1.5" strokeLinecap="round" d="M 3,45 L 3,32 C -2,32 -2,5 8,5 C 18,5 18,32 13,32 L 13,45" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1" opacity="0.3" d="M 13,32 Q 16,35 20,30" />
                    </g>

                    <g transform="translate(84, 30)">
                        <path fill="url(#footVolume)" d={ringToePath} />
                        <path fill="url(#nailGradient)" stroke="#dcbba5" strokeWidth="1" d="M 3,12 C 3,11 11,11 11,12 L 11,17 C 11,18 3,18 3,17 Z" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1.5" strokeLinecap="round" d="M 2,25 C -2,25 0,8 8,8 C 16,8 14,25 10,25" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1" opacity="0.3" d="M 10,30 Q 13,33 16,28" />
                    </g>

                    <g transform="translate(102, 55)">
                        <path fill="url(#footVolume)" d={pinkyToePath} />
                        <path fill="url(#nailGradient)" stroke="#dcbba5" strokeWidth="1" d="M 1,12 C 1,11 7,11 7,12 L 7,16 C 7,17 1,17 1,16 Z" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1.5" strokeLinecap="round" d="M 0,20 C -3,20 -2,8 5,8 C 12,8 10,20 6,20" />
                        <path fill="none" stroke="#c4a48f" strokeWidth="1" opacity="0.3" d="M 0,25 Q -2,28 -5,25" />
                    </g>

                    {/* LAYER 3: BODY OUTLINE */}
                    <g fill="none" stroke="#c4a48f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M 15,85 C 15,80 15,70 15,65" />
                        <path d="M 15,85 C 22,150 20,190 20,190 C 15,280 20,310 45,310 C 70,310 90,300 100,260 C 115,190 118,100 112,85" />
                        <path d="M 112,85 Q 110,80 108,80" />
                    </g>

                    {/* LAYER 4: DETAILS */}
                    <g>
                        <path d="M 28,240 C 20,230 20,210 30,200" fill="none" stroke="#c4a48f" strokeWidth="1.5" opacity="0.4" />
                        <path d="M 90,260 C 100,250 100,230 90,225" fill="none" stroke="#c4a48f" strokeWidth="1.5" opacity="0.4" />
                        <path d="M 20,60 Q 40,65 55,60" fill="none" stroke="#c4a48f" strokeWidth="1" opacity="0.2" />
                    </g>

                    {/* LAYER 5: PRESSURE POINTS (Inside flipped group) */}
                    <g
                        clipPath={`url(#${clipId})`}
                        filter="url(#heatBlur)"
                        opacity="0.6"
                        style={{ mixBlendMode: 'multiply' }}
                    >
                        {points.map((p) => {
                            const svgX = (p.x / 100) * 140;
                            const svgY = (p.y / 100) * 350 - 30;
                            const color = p.value > 250 ? '#ef4444' : p.value > 150 ? '#eab308' : '#3b82f6';

                            return (
                                <circle
                                    key={p.id}
                                    cx={svgX}
                                    cy={svgY}
                                    r={12}
                                    fill={color}
                                    opacity={Math.min(p.value / 300, 1)}
                                />
                            );
                        })}
                    </g>
                </g>
            </svg>
        </div>
    );
};

export const HeatmapDisplay: React.FC<Props> = ({ data }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center w-full">
            <h3 className="text-lg font-semibold text-slate-700 mb-6">足裏圧力ヒートマップ</h3>
            {/* Forced horizontal layout with inline styles to ensure side-by-side display */}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'nowrap',
                    gap: '40px',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%'
                }}
                className="overflow-x-auto py-2"
            >
                <FootShape side="left" points={data.left} />
                <FootShape side="right" points={data.right} />
            </div>

            {/* Legend - Vertical with squares on the right */}
            <div className="mt-8 flex flex-col items-start gap-2 text-sm text-slate-600 font-medium">
                <div className="flex items-center gap-3">
                    <span className="w-4">低</span>
                    <div className="w-4 h-4 rounded-sm bg-[#3b82f6]"></div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="w-4">中</span>
                    <div className="w-4 h-4 rounded-sm bg-[#eab308]"></div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="w-4">高</span>
                    <div className="w-4 h-4 rounded-sm bg-[#ef4444]"></div>
                </div>
            </div>
        </div>
    );
};
