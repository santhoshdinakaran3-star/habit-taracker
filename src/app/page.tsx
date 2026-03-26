import { getHabits, getDayLog } from "@/app/actions";
import DailyDashboard from "@/components/DailyDashboard";
import { Habit, DayLog, HabitEntry, HabitStatus, Category, Frequency, Priority } from "@/types/frontend";

export default async function Home() {
  const habitsData = await getHabits();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dayLogData = await getDayLog(today);

  // Map to safe types (Prisma Dates map to JS Dates, which are fine for Server -> Client component props in current Next.js 
  // BUT to be ultra safe and avoid 'Module not found' if types leak, we cast or ensure structure)

  // Note: Server Components can pass Date objects to Client Components in recent Next.js versions.
  // The error 'Module not found' was specifically about .prisma/client/index-browser.

  // However, ensuring we strictly treat these as our Frontend types helps.

  const safeHabits: Habit[] = habitsData.map(h => ({
    ...h,
    // Enumerations in Prisma match the strings in our frontend types, so coercion is safe
    category: h.category as unknown as Category,
    priority: h.priority as unknown as Priority,
    frequency: h.frequency as unknown as Frequency,
  }));

  const safeDayLog: (DayLog & { entries: HabitEntry[] }) | null = dayLogData ? {
    ...dayLogData,
    entries: dayLogData.entries.map(e => ({
      ...e,
      status: e.status as unknown as HabitStatus
    }))
  } : null;

  return (
    <main className="container" style={{ padding: "2rem 1rem" }}>
      <DailyDashboard
        initialHabits={safeHabits}
        initialDayLog={safeDayLog}
        date={today}
      />
    </main>
  );
}
