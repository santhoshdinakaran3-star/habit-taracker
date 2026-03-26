import React from 'react';

interface CircularProgressProps {
    percentage: number;
    label: string;
    color?: string;
    size?: number;
}

export default function CircularProgress({
    percentage,
    label,
    color = "hsl(var(--primary))",
    size = 120
}: CircularProgressProps) {
    const radius = size * 0.4; // 40% of size
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: size, height: size }}>
                {/* Background Circle */}
                <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="hsl(var(--secondary))"
                        strokeWidth="8"
                        fill="transparent"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={color}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                    />
                </svg>
                {/* Helper Text in Center (Optional) */}
            </div>
            <div style={{ marginTop: "0.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1px", color: "hsl(var(--muted-foreground))" }}>{label}</div>
                <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{percentage}%</div>
            </div>
        </div>
    );
}
