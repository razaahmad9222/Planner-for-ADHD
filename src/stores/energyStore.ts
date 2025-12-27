import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { EnergyLevel, EnergyCheckIn } from '@/types'

interface EnergyStore {
  currentEnergy: EnergyLevel | null
  checkIns: EnergyCheckIn[]
  setEnergy: (level: EnergyLevel) => void
  getCurrentEnergy: () => EnergyLevel
  getBestFocusTime: () => number[]
  getEnergyPrediction: (hour: number) => EnergyLevel
}

export const useEnergyStore = create<EnergyStore>()(
  persist(
    (set, get) => ({
      currentEnergy: null,
      checkIns: [],

      setEnergy: (level) => {
        const checkIn: EnergyCheckIn = {
          timestamp: new Date(),
          level,
        }
        set((state) => ({
          currentEnergy: level,
          checkIns: [...state.checkIns, checkIn],
        }))
      },

      getCurrentEnergy: () => {
        const { currentEnergy } = get()
        if (currentEnergy) return currentEnergy

        const hour = new Date().getHours()
        if (hour >= 7 && hour < 10) return 'good'
        if (hour >= 14 && hour < 16) return 'meh'
        if (hour >= 18 && hour < 21) return 'good'
        return 'meh'
      },

      getBestFocusTime: () => {
        const { checkIns } = get()
        if (checkIns.length < 5) return [9, 19]

        const hourlyEnergy: { [key: number]: EnergyLevel[] } = {}
        checkIns.forEach((checkIn) => {
          const hour = checkIn.timestamp.getHours()
          if (!hourlyEnergy[hour]) hourlyEnergy[hour] = []
          hourlyEnergy[hour].push(checkIn.level)
        })

        const energyScores = Object.entries(hourlyEnergy).map(([hour, levels]) => {
          const score = levels.reduce((sum, level) => {
            const scores = { full: 4, good: 3, meh: 2, drained: 1 }
            return sum + scores[level]
          }, 0) / levels.length
          return { hour: parseInt(hour), score }
        })

        energyScores.sort((a, b) => b.score - a.score)
        return energyScores.slice(0, 2).map((e) => e.hour)
      },

      getEnergyPrediction: (hour) => {
        const { checkIns } = get()
        const relevantCheckIns = checkIns.filter(
          (c) => c.timestamp.getHours() === hour
        )

        if (relevantCheckIns.length === 0) {
          if (hour >= 7 && hour < 10) return 'good'
          if (hour >= 14 && hour < 16) return 'meh'
          if (hour >= 18 && hour < 21) return 'good'
          return 'meh'
        }

        const energyScores = { full: 4, good: 3, meh: 2, drained: 1 }
        const avgScore =
          relevantCheckIns.reduce((sum, c) => sum + energyScores[c.level], 0) /
          relevantCheckIns.length

        if (avgScore >= 3.5) return 'full'
        if (avgScore >= 2.5) return 'good'
        if (avgScore >= 1.5) return 'meh'
        return 'drained'
      },
    }),
    {
      name: 'adhd-planner-energy',
    }
  )
)
