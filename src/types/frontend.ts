// Pure constants to replace Enums
export const Category = {
    HEALTH: "HEALTH",
    STUDY: "STUDY",
    CAREER: "CAREER",
    MIND: "MIND",
    PERSONAL: "PERSONAL"
} as const;

export type Category = typeof Category[keyof typeof Category];

export const Priority = {
    HIGH: "HIGH",
    MEDIUM: "MEDIUM",
    LOW: "LOW"
} as const;

export type Priority = typeof Priority[keyof typeof Priority];

export const Frequency = {
    DAILY: "DAILY",
    WEEKLY: "WEEKLY"
} as const;

export type Frequency = typeof Frequency[keyof typeof Frequency];

export const HabitStatus = {
    COMPLETED: "COMPLETED",
    PARTIAL: "PARTIAL",
    SKIPPED: "SKIPPED",
    MISSED: "MISSED"
} as const;

export type HabitStatus = typeof HabitStatus[keyof typeof HabitStatus];

export interface Habit {
    id: string;
    name: string;
    category: Category;
    priority: Priority;
    frequency: Frequency;
    target: string;
    dailyGoal: number | null;
    unit: string | null;
    monthlyGoal: string | null;
    yearlyGoal: string | null;
    createdAt: Date;
    archived: boolean;
    color: string;
}

export interface HabitEntry {
    id: string;
    date: Date;
    habitId: string;
    dayLogId: string;
    status: HabitStatus;
    value: number | null;
    notes: string | null;
}

export interface DayLog {
    id: string;
    date: Date;
    isWorkingDay: boolean;
    mood: string | null;
    energy: number | null;
    focus: number | null;
    stress: number | null;
    sleepHours: number | null;
    screenTime: number | null;
    steps: number | null;
    water: number | null;
    customField1: string | null;
    customField2: string | null;
    reflection: {
        wentWell?: string;
        notWell?: string;
        distraction?: string;
        win?: string;
        improve?: string;
    } | null;
    productivityScore: number | null;
    completionPercent: number | null;
}
