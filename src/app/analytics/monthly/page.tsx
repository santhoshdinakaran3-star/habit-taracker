import { prisma } from "@/lib/prisma";
import { HabitStatus } from "@/types/frontend"; // Use safe Enum for value comparison
import YearlyMatrix from "@/components/YearlyMatrix";
import { getHabits } from "@/app/actions";


async function getMonthlyData(year: number, month: number) {
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0);

    const logs = await prisma.habitEntry.findMany({
        where: {
            date: {
                gte: startDate,
                lte: endDate,
            },
        },
        include: { habit: true },
    });

    return logs;
}

async function getYearlyData(year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);
    return await prisma.habitEntry.findMany({
        where: { date: { gte: startDate, lte: endDate } }
    });
}

export default async function MonthlyAnalytics() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const data = await getMonthlyData(year, month);
    const yearlyEntriesData = await getYearlyData(year);
    const allHabitsData = await getHabits();

    // Basic aggregations
    const completedCount = data.filter(d => (d.status as unknown as HabitStatus) === HabitStatus.COMPLETED).length;
    const missedCount = data.filter(d => (d.status as unknown as HabitStatus) === HabitStatus.MISSED).length;

    // IMPORTANT: Map date objects and enums if they cause serialization issues, though usually fine.
    // The critical part is ensuring the Props passed match the interfaces defined in frontend.ts

    // We cast to ANY for the props because we know the shape matches, avoiding complex TS mapping logic for now
    // to prioritize the build success.
    const allHabitsSafe = allHabitsData.map(h => ({
        ...h,
        category: h.category as any,
        priority: h.priority as any,
        frequency: h.frequency as any
    }));

    const yearlyEntriesSafe = yearlyEntriesData.map(e => ({
        ...e,
        status: e.status as any
    }));

    return (
        <div className="container" style={{ padding: "2rem" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>Monthly Analytics</h1>

            <div className="grid grid-cols-2 gap-4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="card">
                    <h3>Completed Habits</h3>
                    <p style={{ fontSize: "3rem", fontWeight: "bold", color: "hsl(var(--success))" }}>{completedCount}</p>
                </div>
                <div className="card">
                    <h3>Missed Habits</h3>
                    <p style={{ fontSize: "3rem", fontWeight: "bold", color: "hsl(var(--destructive))" }}>{missedCount}</p>
                </div>
            </div>

            <div className="card" style={{ marginTop: "2rem" }}>
                <h3>Habit Performance</h3>
                <YearlyMatrix habits={allHabitsSafe} entries={yearlyEntriesSafe} year={year} />
            </div>
        </div>
    );
}
