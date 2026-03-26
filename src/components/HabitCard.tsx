import { useState } from "react";
import { Check, Trash2, Edit2 } from "lucide-react";
import { Habit } from "@/types";
import { useHabits } from "@/context/HabitContext";

interface HabitCardProps {
    habit: Habit;
}

export default function HabitCard({ habit }: HabitCardProps) {
    const { toggleHabit, getHabitCompletion, deleteHabit } = useHabits();
    const today = new Date().toISOString().split("T")[0];
    const isCompleted = getHabitCompletion(habit.id, today);

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this habit?")) {
            deleteHabit(habit.id);
        }
    };

    return (
        <div className="card" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1rem",
            borderLeft: `5px solid ${habit.color}`
        }}>
            <div>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>{habit.name}</h3>
                <p style={{ fontSize: "0.875rem", color: "hsl(var(--muted-foreground))" }}>
                    {habit.frequency}
                </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <button
                    onClick={() => toggleHabit(habit.id, today)}
                    style={{
                        width: "3rem",
                        height: "3rem",
                        borderRadius: "50%",
                        backgroundColor: isCompleted ? `hsl(var(--success))` : "hsl(var(--secondary))",
                        color: isCompleted ? "hsl(var(--success-foreground))" : "hsl(var(--muted-foreground))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s"
                    }}
                    title={isCompleted ? "Mark as undone" : "Mark as done"}
                >
                    <Check size={24} />
                </button>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ display: "flex", gap: "2px" }}>
                        {[...Array(7)].map((_, i) => {
                            const d = new Date();
                            d.setDate(d.getDate() - (6 - i));
                            const dateStr = d.toISOString().split("T")[0];
                            const done = getHabitCompletion(habit.id, dateStr);
                            return (
                                <div
                                    key={i}
                                    title={dateStr}
                                    style={{
                                        width: "0.5rem",
                                        height: "0.5rem",
                                        borderRadius: "50%",
                                        backgroundColor: done ? habit.color : "hsl(var(--secondary))",
                                        opacity: done ? 1 : 0.5
                                    }}
                                />
                            );
                        })}
                    </div>

                    <button
                        onClick={handleDelete}
                        style={{ color: "hsl(var(--destructive))", opacity: 0.7, alignSelf: "flex-end" }}
                        title="Delete Habit"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
