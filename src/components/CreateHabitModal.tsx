"use client";

import { useState } from "react";
import { Plus, X, Activity, BookOpen, Briefcase, Brain, User } from "lucide-react";
import { createHabit } from "@/app/actions";
import { Category, Priority, Frequency } from "@/types/frontend";

// Mapping icons to categories
const CategoryIcons = {
    [Category.HEALTH]: Activity,
    [Category.STUDY]: BookOpen,
    [Category.CAREER]: Briefcase,
    [Category.MIND]: Brain,
    [Category.PERSONAL]: User,
};

const CategoryColors = {
    [Category.HEALTH]: "#22c55e",
    [Category.STUDY]: "#f97316",
    [Category.CAREER]: "#3b82f6",
    [Category.MIND]: "#a855f7",
    [Category.PERSONAL]: "#ec4899",
};

export default function CreateHabitModal() {
    const [isOpen, setIsOpen] = useState(false);

    // Form State
    const [name, setName] = useState("");
    const [category, setCategory] = useState<Category>(Category.HEALTH);
    const [priority, setPriority] = useState<Priority>(Priority.HIGH);
    const [target, setTarget] = useState("30 min");
    const [frequency, setFrequency] = useState<Frequency>(Frequency.DAILY);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createHabit({
            name,
            category,
            priority,
            frequency,
            target,
            color: CategoryColors[category],
        });
        setIsOpen(false);
        setName("");
        // Reset defaults if needed
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="btn btn-primary"
                style={{ width: "100%", marginBottom: "2rem" }}
            >
                <Plus size={20} style={{ marginRight: "0.5rem" }} />
                Create New Habit
            </button>
        );
    }

    return (
        <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50
        }}>
            <div className="card" style={{ width: "100%", maxWidth: "500px", maxHeight: "90vh", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                    <h3>Create Habit</h3>
                    <button onClick={() => setIsOpen(false)}><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

                    <div>
                        <label className="label">Habit Name</label>
                        <input
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Morning Run"
                            required
                            style={{ width: "100%", padding: "0.5rem", borderRadius: "0.5rem", background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", color: "white" }}
                        />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        <div>
                            <label className="label">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value as Category)}
                                style={{ width: "100%", padding: "0.5rem", borderRadius: "0.5rem", background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", color: "white" }}
                            >
                                {Object.keys(Category).map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="label">Priority</label>
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value as Priority)}
                                style={{ width: "100%", padding: "0.5rem", borderRadius: "0.5rem", background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", color: "white" }}
                            >
                                {Object.keys(Priority).map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="label">Daily Target</label>
                        <input
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            placeholder="e.g. 30 min, 10 pages"
                            style={{ width: "100%", padding: "0.5rem", borderRadius: "0.5rem", background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", color: "white" }}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                        Save Habit
                    </button>

                </form>
            </div>
        </div>
    );
}
