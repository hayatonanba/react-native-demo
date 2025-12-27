import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Habit = {
  id: string;
  name: string;
  targetPerDay: number;
  createdAt: number;
};

export type DailyLog = {
  date: string;
  counts: Record<string, number>;
};

type HabitState = {
  habits: Habit[];
  logs: Record<string, DailyLog>;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  addHabit: (name: string, targetPerDay: number) => void;
  updateHabit: (id: string, updates: { name: string; targetPerDay: number }) => void;
  deleteHabit: (id: string) => void;
  incrementHabit: (id: string, date: string) => void;
  resetAll: () => void;
};

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const useHabitStore = create<HabitState>()(
  persist(
    (set) => ({
      habits: [],
      logs: {},
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      addHabit: (name, targetPerDay) =>
        set((state) => ({
          habits: [
            ...state.habits,
            { id: createId(), name: name.trim(), targetPerDay, createdAt: Date.now() },
          ],
        })),
      updateHabit: (id, updates) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id
              ? { ...habit, name: updates.name.trim(), targetPerDay: updates.targetPerDay }
              : habit
          ),
        })),
      deleteHabit: (id) =>
        set((state) => {
          const nextLogs: Record<string, DailyLog> = {};
          Object.entries(state.logs).forEach(([date, log]) => {
            if (log.counts[id] === undefined) {
              nextLogs[date] = log;
              return;
            }
            const { [id]: _, ...rest } = log.counts;
            nextLogs[date] = { ...log, counts: rest };
          });
          return {
            habits: state.habits.filter((habit) => habit.id !== id),
            logs: nextLogs,
          };
        }),
      incrementHabit: (id, date) =>
        set((state) => {
          const existingLog = state.logs[date];
          const counts = existingLog?.counts ?? {};
          const current = counts[id] ?? 0;
          const nextLog: DailyLog = {
            date,
            counts: { ...counts, [id]: current + 1 },
          };
          return { logs: { ...state.logs, [date]: nextLog } };
        }),
      resetAll: () => set({ habits: [], logs: {} }),
    }),
    {
      name: 'habit-tracker-store',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
