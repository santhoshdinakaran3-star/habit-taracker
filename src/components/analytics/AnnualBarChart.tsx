import React from 'react';

// Simplified Bar Chart using CSS Flexbox for bars
export default function AnnualBarChart() {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    // Mock data to match the visual style before connecting real data
    const data = [
        { completed: 249, goal: 300, remaining: 51 },
        { completed: 236, goal: 300, remaining: 64 },
        { completed: 256, goal: 300, remaining: 44 },
        { completed: 257, goal: 300, remaining: 43 },
        { completed: 260, goal: 300, remaining: 40 },
        { completed: 264, goal: 300, remaining: 36 },
        { completed: 218, goal: 300, remaining: 82 },
        { completed: 259, goal: 300, remaining: 41 },
        { completed: 254, goal: 300, remaining: 46 },
        { completed: 255, goal: 300, remaining: 45 },
        { completed: 252, goal: 300, remaining: 48 },
        { completed: 280, goal: 300, remaining: 20 },
    ];

    const maxVal = 400;

    return (
        <div className="card" style={{ width: "100%", height: "100%", padding: "1.5rem" }}>
            <h3 style={{ textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "1px", marginBottom: "1rem", textAlign: "center" }}>Annual Progress Overview</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "2rem", fontSize: "0.8rem" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><div style={{ width: 8, height: 8, background: "#10b981" }} /> Completed</span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><div style={{ width: 8, height: 2, background: "#0ea5e9" }} /> Goal</span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><div style={{ width: 8, height: 2, background: "#f43f5e" }} /> Remaining</span>
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: "250px", gap: "0.5rem" }}>
                {data.map((d, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end", flex: 1 }}>
                        {/* The Bar */}
                        <div style={{ position: "relative", width: "100%", height: `${(d.completed / maxVal) * 100}%`, background: "#10b981", borderRadius: "4px 4px 0 0", minWidth: "20px" }}>
                            {/* Dashed Goal Line (Simulated) */}
                            <div style={{ position: "absolute", bottom: `${(d.goal / d.completed) * 100}%`, width: "100%", borderTop: "2px dashed #0ea5e9" }} />
                        </div>
                        <span style={{ fontSize: "0.7rem", marginTop: "0.5rem", color: "hsl(var(--muted-foreground))" }}>{months[i]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
