'use server'

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
// Note: We ONLY import from frontend types to keep signature safe for client components
import { Category, Priority, Frequency, HabitStatus } from "@/types/frontend";

// --- Habit Actions ---

export async function createHabit(data: {
    name: string;
    category: Category;
    priority: Priority;
    frequency: Frequency;
    target: string;
    dailyGoal?: number;
    unit?: string;
    color: string;
}) {
    // We use `as any` or explicit strings because the runtime values match.
    await prisma.habit.create({
        data: {
            name: data.name,
            category: data.category as any, // Cast to any ensures Prisma accepts the string "HEALTH" etc.
            priority: data.priority as any,
            frequency: data.frequency as any,
            target: data.target,
            dailyGoal: data.dailyGoal,
            unit: data.unit,
            color: data.color
        },
    });
    revalidatePath("/");
}

export async function getHabits() {
    const habits = await prisma.habit.findMany({
        where: { archived: false },
        orderBy: { createdAt: "asc" },
    });
    return habits;
}

export async function deleteHabit(id: string) {
    await prisma.habit.update({
        where: { id },
        data: { archived: true },
    });
    revalidatePath("/");
}

// --- Daily Logging Actions ---

export async function getDayLog(date: Date) {
    const log = await prisma.dayLog.findUnique({
        where: { date },
        include: { entries: true },
    });
    return log;
}

export async function upsertDayLog(date: Date, data: {
    isWorkingDay?: boolean;
    mood?: string;
    energy?: number;
    focus?: number;
    stress?: number;
    sleepHours?: number;
    reflection?: {
        wentWell?: string;
        notWell?: string;
        distraction?: string;
        win?: string;
        improve?: string;
    }
}) {
    const { isWorkingDay, mood, energy, focus, stress, sleepHours, reflection } = data;

    await prisma.dayLog.upsert({
        where: { date },
        update: {
            isWorkingDay,
            mood,
            energy,
            focus,
            stress,
            sleepHours,
            reflection: reflection as any,
        },
        create: {
            date,
            isWorkingDay,
            mood,
            energy,
            focus,
            stress,
            sleepHours,
            reflection: reflection as any,
        },
    });
    revalidatePath("/");
}

export async function toggleHabitStatus(habitId: string, date: Date, currentStatus: HabitStatus) {
    // Find or create the DayLog first
    let dayLog = await prisma.dayLog.findUnique({ where: { date } });

    if (!dayLog) {
        dayLog = await prisma.dayLog.create({
            data: { date },
        });
    }

    const newStatus = (currentStatus === HabitStatus.COMPLETED) ? "MISSED" : "COMPLETED";

    await prisma.habitEntry.upsert({
        where: {
            habitId_date: {
                habitId,
                date,
            },
        },
        update: { status: newStatus as any },
        create: {
            habitId,
            dayLogId: dayLog.id,
            date,
            status: newStatus as any,
        },
    });
    revalidatePath("/");
}

// Analytics Helpers
export async function getMonthlyStats(monthStart: Date, monthEnd: Date) {
    const entries = await prisma.habitEntry.groupBy({
        by: ['status'],
        where: {
            date: {
                gte: monthStart,
                lte: monthEnd,
            }
        },
        _count: true,
    });
    return entries;
}