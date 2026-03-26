import { useState } from "react";
import { Plus, X } from "lucide-react";
import { useHabits } from "@/context/HabitContext";
import { Frequency } from "@/types";

export default function AddHabitForm() {
    const { addHabit } = useHabits();
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [color, setColor] = useState("#7c3aed"); // Default violet
    const [frequency, setFrequency] = useState<Frequency>("daily");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        addHabit({
            name,
            color,
            frequency,
        });

        // Reset and close
        setName("");
        setColor("#7c3aed");
        setFrequency("daily");
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="btn btn-primary"
                style={{ width: "100%", marginBottom: "1rem" }}
            >
                <Plus size={20} style={{ marginRight: "0.5rem" }} />
                Add New Habit
            </button>
        );
    }

    return (
        <div className="card" style={{ marginBottom: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                <h3 style={{ fontSize: "1.1rem" }}>New Habit</h3>
                <button onClick={() => setIsOpen(false)} style={{ color: "hsl(var(--muted-foreground))" }}>
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem" }}>Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Read 30 mins"
                        required
                        style={{
                            width: "100%",
                            padding: "0.75rem",
                            borderRadius: "var(--radius)",
                            border: "1px solid hsl(var(--border))",
                            backgroundColor: "hsl(var(--background))",
                            color: "hsl(var(--foreground))"
                        }}
                    />
                </div>

                <div style={{ display: "flex", gap: "1rem" }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem" }}>Frequency</label>
                        <select
                            value={frequency}
                            onChange={(e) => setFrequency(e.target.value as Frequency)}
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "var(--radius)",
                                border: "1px solid hsl(var(--border))",
                                backgroundColor: "hsl(var(--background))",
                                color: "hsl(var(--foreground))"
                            }}
                        >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem" }}>Color</label>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                style={{
                                    width: "3rem",
                                    height: "3rem",
                                    padding: 0,
                                    border: "none",
                                    borderRadius: "var(--radius)",
                                    cursor: "pointer",
                                    backgroundColor: "transparent"
                                }}
                            />
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: "0.5rem" }}>
                    Create Habit
                </button>
            </form>
        </div>
    );
}
