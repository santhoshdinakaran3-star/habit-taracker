import React from 'react';
import CircularProgress from './CircularProgress';
import AnnualBarChart from './AnnualBarChart';
import { HabitStatus } from "@/types/frontend";

export default function AnnualDashboardClient() {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: "1.5rem", padding: "1rem", minHeight: "100vh" }}>

            {/* Left Sidebar Metrics */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="card" style={{ background: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)", color: "white", padding: "2rem 1.5rem" }}>
                    <h2 style={{ fontSize: "2rem", fontWeight: "bold" }}>2025</h2>
                    <p style={{ opacity: 0.9 }}>ANNUAL DASHBOARD</p>
                </div>

                <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div>
                        <div style={{ fontSize: "0.75rem", color: "hsl(var(--muted-foreground))" }}>TOTAL DAILY HABITS</div>
                        <div style={{ fontSize: "2rem", fontWeight: "bold" }}>16</div>
                    </div>
                    <div style={{ height: "1px", background: "hsl(var(--border))" }} />
                    <div>
                        <div style={{ fontSize: "0.75rem", color: "hsl(var(--muted-foreground))" }}>COMPLETED</div>
                        <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#10b981" }}>3,050</div>
                    </div>
                    <div style={{ height: "1px", background: "hsl(var(--border))" }} />
                    <div>
                        <div style={{ fontSize: "0.75rem", color: "hsl(var(--muted-foreground))" }}>REMAINING</div>
                        <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#f43f5e" }}>656</div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

                {/* Top Row: Circles & Charts */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                    {/* Momentum Circles */}
                    <div className="card" style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "2rem 1rem" }}>
                        <CircularProgress percentage={82} label="Momentum" color="#0ea5e9" size={100} />
                        <CircularProgress percentage={91} label="Total Progress" color="#10b981" size={100} />
                    </div>

                    {/* Bar Chart */}
                    <AnnualBarChart />
                </div>

                {/* Bottom Row: Detailed Grid */}
                <div className="card" style={{ overflowX: "auto" }}>
                    <h3 style={{ textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "1px", marginBottom: "1rem", padding: "0 1rem" }}>Detailed Progress (Sample)</h3>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                        <thead>
                            <tr style={{ background: "hsl(var(--secondary))" }}>
                                <th style={{ padding: "1rem", textAlign: "left", borderRadius: "8px 0 0 8px" }}>Habit</th>
                                <th style={{ padding: "0.5rem" }}>Daily Goal</th>
                                <th style={{ padding: "0.5rem" }}>Jan</th>
                                <th style={{ padding: "0.5rem" }}>Feb</th>
                                <th style={{ padding: "0.5rem" }}>Mar</th>
                                <th style={{ padding: "0.5rem" }}>Total</th>
                                <th style={{ padding: "1rem", borderRadius: "0 8px 8px 0" }}>%</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5].map(i => (
                                <tr key={i} style={{ borderBottom: "1px solid hsl(var(--border))" }}>
                                    <td style={{ padding: "1rem" }}>Read Book</td>
                                    <td style={{ textAlign: "center" }}>30m</td>
                                    <td style={{ textAlign: "center", color: "#10b981" }}>25/31</td>
                                    <td style={{ textAlign: "center", color: "#10b981" }}>22/28</td>
                                    <td style={{ textAlign: "center", color: "#f43f5e" }}>17/31</td>
                                    <td style={{ textAlign: "center" }}>64</td>
                                    <td style={{ textAlign: "center" }}>
                                        <div style={{ width: "100%", background: "hsl(var(--secondary))", height: "6px", borderRadius: "3px" }}>
                                            <div style={{ width: "70%", background: "#0ea5e9", height: "100%", borderRadius: "3px" }} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
