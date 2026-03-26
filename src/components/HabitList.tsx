import { useHabits } from "@/context/HabitContext";
import HabitCard from "./HabitCard";

export default function HabitList() {
    const { habits } = useHabits();

    if (habits.length === 0) {
        return (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "hsl(var(--muted-foreground))" }}>
                <p>No habits yet. Start by adding one!</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            {habits.map((habit) => (
                <HabitCard key={habit.id} habit={habit} />
            ))}
        </div>
    );
}
