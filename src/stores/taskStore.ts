import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Task, TaskStatus } from '@/types'

interface TaskStore {
  tasks: Task[]
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'rescheduleCount' | 'status'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  completeTask: (id: string) => void
  snoozeTask: (id: string, newDate?: Date) => void
  getTodayTasks: () => Task[]
  getUpcomingTasks: () => Task[]
  getCrisisTasks: () => Task[]
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: crypto.randomUUID(),
          status: 'active' as TaskStatus,
          createdAt: new Date(),
          updatedAt: new Date(),
          rescheduleCount: 0,
        }
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }))
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date() }
              : task
          ),
        }))
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }))
      },

      completeTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: 'completed' as TaskStatus,
                  completedAt: new Date(),
                  updatedAt: new Date(),
                }
              : task
          ),
        }))
      },

      snoozeTask: (id, newDate) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: 'snoozed' as TaskStatus,
                  dueDate: newDate || task.dueDate,
                  rescheduleCount: task.rescheduleCount + 1,
                  updatedAt: new Date(),
                }
              : task
          ),
        }))
      },

      getTodayTasks: () => {
        const now = new Date()
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const tomorrow = new Date(today)
        tomorrow.setDate(tomorrow.getDate() + 1)

        return get().tasks.filter(
          (task) =>
            task.status === 'active' &&
            task.dueDate &&
            task.dueDate >= today &&
            task.dueDate < tomorrow
        )
      },

      getUpcomingTasks: () => {
        return get()
          .tasks.filter((task) => task.status === 'active')
          .sort((a, b) => {
            if (!a.dueDate) return 1
            if (!b.dueDate) return -1
            return a.dueDate.getTime() - b.dueDate.getTime()
          })
      },

      getCrisisTasks: () => {
        const now = new Date()
        return get()
          .tasks.filter(
            (task) =>
              task.status === 'active' &&
              (task.priority === 'urgent' ||
                (task.dueDate && task.dueDate <= now))
          )
          .sort((a, b) => {
            const urgencyA = a.priority === 'urgent' ? 0 : 1
            const urgencyB = b.priority === 'urgent' ? 0 : 1
            if (urgencyA !== urgencyB) return urgencyA - urgencyB

            if (a.dueDate && b.dueDate) {
              return a.dueDate.getTime() - b.dueDate.getTime()
            }
            return 0
          })
          .slice(0, 3)
      },
    }),
    {
      name: 'adhd-planner-tasks',
    }
  )
)
