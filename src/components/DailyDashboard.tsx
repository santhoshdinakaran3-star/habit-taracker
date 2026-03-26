"use client";

import { useState } from "react";
import { Habit, DayLog, HabitEntry, HabitStatus } from "@/types/frontend";
import { toggleHabitStatus, upsertDayLog } from "@/app/actions";
import { Check, Circle, Plus, ClipboardList } from "lucide-react";
import CreateHabitModal from "./CreateHabitModal";

interface DailyDashboardProps {
    initialHabits: Habit[];
    initialDayLog: (DayLog & { entries: HabitEntry[] }) | null;
    date: Date;
}

export default function DailyDashboard({ initialHabits, initialDayLog, date }: DailyDashboardProps) {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // Optimistic UI state
    const [completedHabits, setCompletedHabits] = useState<Record<string, HabitStatus>>(() => {
        const map: Record<string, HabitStatus> = {};
        if (initialDayLog && initialDayLog.entries) {
            initialDayLog.entries.forEach((e: HabitEntry) => {
                map[e.habitId] = e.status;
            });
        }
        return map;
    });

    const handleToggle = async (habitId: string) => {
        const currentStatus = completedHabits[habitId] || "MISSED"; // Default to missed if not found (or 'empty')
        // Logic: If Completed -> remove/missed. If Not completed -> Completed.
        const newStatus = currentStatus === "COMPLETED" ? "MISSED" : "COMPLETED";

        // Optimistic update
        setCompletedHabits(prev => ({
            ...prev,
            [habitId]: newStatus
        }));

        await toggleHabitStatus(habitId, date, currentStatus as HabitStatus);
    };

    const isWorkingDay = initialDayLog?.isWorkingDay ?? true; // Default true

    return (
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>

            {/* Header Section */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
                <div>
                    <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Today's Tasks</h1>
                    <p style={{ color: "hsl(var(--muted-foreground))" }}>
                        {date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                    </p>
                </div>

                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="btn-primary"
                    style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", borderRadius: "2rem" }}
                >
                    <Plus size={20} />
                    <span>Add Task</span>
                </button>
            </div>

            {/* Stats Summary */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
                <div className="card" style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ padding: "0.75rem", background: "hsl(var(--primary) / 0.1)", borderRadius: "50%", color: "hsl(var(--primary))" }}>
                        <ClipboardList size={24} />
                    </div>
                    <div>
                        <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{initialHabits.length}</div>
                        <div style={{ fontSize: "0.875rem", color: "hsl(var(--muted-foreground))" }}>Total Tasks</div>
                    </div>
                </div>
                {/* Can add more stats here */}
            </div>

            {/* Task List */}
            <div className="card" style={{ padding: "0", overflow: "hidden" }}>
                {initialHabits.length === 0 ? (
                    <div style={{ padding: "3rem", textAlign: "center", color: "hsl(var(--muted-foreground))" }}>
                        <p>No tasks for today.</p>
                        <button onClick={() => setIsCreateModalOpen(true)} style={{ marginTop: "1rem", color: "hsl(var(--primary))", textDecoration: "underline" }}>Create one</button>
                    </div>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        {initialHabits.map((habit, index) => {
                            const isCompleted = completedHabits[habit.id] === "COMPLETED";
                            return (
                                <div
                                    key={habit.id}
                                    onClick={() => handleToggle(habit.id)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "1rem",
                                        padding: "1rem 1.5rem",
                                        borderBottom: index !== initialHabits.length - 1 ? "1px solid hsl(var(--border))" : "none",
                                        cursor: "pointer",
                                        transition: "background 0.2s",
                                        backgroundColor: isCompleted ? "hsla(var(--background), 0.5)" : "transparent"
                                    }}
                                    className="task-row hover:bg-white/5"
                                >
                                    {/* Checkbox */}
                                    <div style={{
                                        width: "1.5rem",
                                        height: "1.5rem",
                                        borderRadius: "6px",
                                        border: `2px solid ${isCompleted ? habit.color : "hsl(var(--muted-foreground))"}`,
                                        backgroundColor: isCompleted ? habit.color : "transparent",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        transition: "all 0.2s"
                                    }}>
                                        {isCompleted && <Check size={16} color="white" strokeWidth={3} />}
                                    </div>

                                    {/* Content */}
                                    <div style={{ flex: 1, opacity: isCompleted ? 0.5 : 1, transition: "opacity 0.2s" }}>
                                        <div style={{
                                            fontSize: "1rem",
                                            fontWeight: "500",
                                            textDecoration: isCompleted ? "line-through" : "none",
                                            color: isCompleted ? "hsl(var(--muted-foreground))" : "hsl(var(--foreground))"
                                        }}>
                                            {habit.name}
                                        </div>
                                        <div style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem", marginTop: "0.25rem", color: "hsl(var(--muted-foreground))" }}>
                                            <span style={{ textTransform: "capitalize" }}>{habit.category.toLowerCase()}</span>
                                            {habit.target && <span>• {habit.target}</span>}
                                        </div>
                                    </div>

                                    {/* Action/Time (Optional) */}
                                    {/* We can put the time input here if needed, keeping it simple for now */}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {isCreateModalOpen && (
                <CreateHabitModal onClose={() => setIsCreateModalOpen(false)} />
            )}
        </div>
    );
}
