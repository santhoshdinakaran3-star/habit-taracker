"use client";

import React, { createContext, useContext, useState } from "react";

// For V2, we might not strictly need a complex context if we use Server Components + Optimistic UI
// But keeping it for global state like "Selected Date" is useful.

interface HabitContextType {
    selectedDate: Date;
    setSelectedDate: (date: Date) => void;
    // We can add more global UI state here
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
    const [selectedDate, setSelectedDate] = useState(new Date());

    return (
        <HabitContext.Provider
            value={{
                selectedDate,
                setSelectedDate,
            }}
        >
            {children}
        </HabitContext.Provider>
    );
}

export function useHabits() {
    const context = useContext(HabitContext);
    if (context === undefined) {
        throw new Error("useHabits must be used within a HabitProvider");
    }
    return context;
}
