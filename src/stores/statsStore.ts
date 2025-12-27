import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CompletionStats } from '@/types'
import { startOfDay, startOfWeek, startOfMonth, differenceInDays } from 'date-fns'

interface StatsStore {
  completions: { date: Date; minutes: number }[]
  lastCompletionDate: Date | null
  recordCompletion: (minutes: number) => void
  getStats: () => CompletionStats
  getWeeklyPattern: () => { day: number; completions: number }[]
}

export const useStatsStore = create<StatsStore>()(
  persist(
    (set, get) => ({
      completions: [],
      lastCompletionDate: null,

      recordCompletion: (minutes) => {
        const now = new Date()
        set((state) => ({
          completions: [...state.completions, { date: now, minutes }],
          lastCompletionDate: now,
        }))
      },

      getStats: () => {
        const { completions, lastCompletionDate } = get()
        const now = new Date()
        const todayStart = startOfDay(now)
        const weekStart = startOfWeek(now)
        const monthStart = startOfMonth(now)

        const today = completions.filter(
          (c) => c.date >= todayStart
        ).length

        const week = completions.filter(
          (c) => c.date >= weekStart
        ).length

        const month = completions.filter(
          (c) => c.date >= monthStart
        ).length

        const totalMinutes = completions.reduce(
          (sum, c) => sum + c.minutes,
          0
        )

        let streak = 0
        if (lastCompletionDate) {
          const daysSinceLastCompletion = differenceInDays(
            startOfDay(now),
            startOfDay(lastCompletionDate)
          )

          if (daysSinceLastCompletion <= 1) {
            let currentDate = startOfDay(now)
            while (true) {
              const hasCompletion = completions.some(
                (c) => startOfDay(c.date).getTime() === currentDate.getTime()
              )
              if (!hasCompletion) break
              streak++
              currentDate = new Date(currentDate)
              currentDate.setDate(currentDate.getDate() - 1)
            }
          }
        }

        return {
          today,
          week,
          month,
          streak,
          totalMinutes,
        }
      },

      getWeeklyPattern: () => {
        const { completions } = get()
        const weekStart = startOfWeek(new Date())
        const weeklyCompletions = completions.filter(
          (c) => c.date >= weekStart
        )

        const pattern: { day: number; completions: number }[] = []
        for (let i = 0; i < 7; i++) {
          const dayCompletions = weeklyCompletions.filter(
            (c) => c.date.getDay() === i
          ).length
          pattern.push({ day: i, completions: dayCompletions })
        }

        return pattern
      },
    }),
    {
      name: 'adhd-planner-stats',
    }
  )
)
