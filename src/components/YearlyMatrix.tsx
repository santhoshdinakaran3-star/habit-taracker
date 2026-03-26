import { Habit, HabitEntry, HabitStatus } from "@/types/frontend";

interface YearlyMatrixProps {
    habits: Habit[];
    entries: HabitEntry[]; // All entries for the year
    year: number;
}

export default function YearlyMatrix({ habits, entries, year }: YearlyMatrixProps) {
    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    return (
        <div className="card" style={{ overflowX: "auto" }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>{year} Habit Matrix</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
                <thead>
                    <tr>
                        <th style={{ textAlign: "left", padding: "0.5rem" }}>Habit</th>
                        {months.map(m => (
                            <th key={m} style={{ padding: "0.5rem", fontSize: "0.875rem", color: "hsl(var(--muted-foreground))" }}>{m}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {habits.map(habit => (
                        <tr key={habit.id} style={{ borderTop: "1px solid hsl(var(--border))" }}>
                            <td style={{ padding: "0.75rem 0.5rem", fontWeight: "500" }}>{habit.name}</td>
                            {months.map((_, monthIndex) => {
                                // simple calc: did we meet the goal?
                                // For now, let's just show completion count or a color block
                                // Getting entries for this habit in this month
                                const monthlyEntries = entries.filter(e => {
                                    const d = new Date(e.date);
                                    return e.habitId === habit.id && d.getMonth() === monthIndex;
                                });
                                const completed = monthlyEntries.filter(e => e.status === HabitStatus.COMPLETED).length;

                                // Simple heuristic: Green if > 0 (placeholder for real goal logic)
                                const color = completed > 0 ? "hsl(var(--success))" : "hsl(var(--muted))";
                                const opacity = completed > 0 ? Math.min(completed / 10, 1) : 0.3; // deeper color for more completions

                                return (
                                    <td key={monthIndex} style={{ textAlign: "center", padding: "0.5rem" }}>
                                        <div
                                            title={`${completed} entries`}
                                            style={{
                                                width: "1.5rem",
                                                height: "1.5rem",
                                                borderRadius: "4px",
                                                backgroundColor: color,
                                                opacity,
                                                margin: "0 auto"
                                            }}
                                        />
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
