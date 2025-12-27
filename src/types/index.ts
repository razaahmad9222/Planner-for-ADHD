export type EnergyLevel = 'full' | 'good' | 'meh' | 'drained'

export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export type TaskStatus = 'active' | 'completed' | 'snoozed' | 'archived'

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: Priority
  energyRequired: EnergyLevel
  estimatedMinutes: number
  dueDate?: Date
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
  tags: string[]
  subtasks?: SubTask[]
  rescheduleCount: number
  notes?: string
}

export interface SubTask {
  id: string
  title: string
  completed: boolean
}

export interface EnergyCheckIn {
  timestamp: Date
  level: EnergyLevel
  context?: string
}

export interface UserPattern {
  bestFocusTimes: number[]
  averageTaskDuration: number
  completionRate: number
  preferredBreakInterval: number
  energyPatterns: {
    hour: number
    averageEnergy: number
  }[]
}

export interface CompletionStats {
  today: number
  week: number
  month: number
  streak: number
  totalMinutes: number
}

export interface AppSettings {
  notificationsEnabled: boolean
  voiceEnabled: boolean
  crisisModeThreshold: number
  focusSessionLength: number
  theme: 'light' | 'dark' | 'auto'
}
