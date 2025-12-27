import { motion } from 'framer-motion'
import { useTaskStore } from '@/stores/taskStore'
import { useEnergyStore } from '@/stores/energyStore'
import { TaskCard } from '@/components/task/TaskCard'
import { EnergyIndicator } from '@/components/ui/EnergyIndicator'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Sparkles, RefreshCw } from 'lucide-react'
import { format } from 'date-fns'

export function NowView() {
  const tasks = useTaskStore((s) => s.tasks)
  const completeTask = useTaskStore((s) => s.completeTask)
  const getCurrentEnergy = useEnergyStore((s) => s.getCurrentEnergy)
  const currentEnergy = getCurrentEnergy()

  const activeTasks = tasks
    .filter((t) => t.status === 'active')
    .sort((a, b) => {
      const now = new Date()
      const aOverdue = a.dueDate && a.dueDate < now ? 1 : 0
      const bOverdue = b.dueDate && b.dueDate < now ? 1 : 0
      if (aOverdue !== bOverdue) return bOverdue - aOverdue

      const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })

  const suggestedTasks = activeTasks.slice(0, 3)

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return '☀️ Good morning!'
    if (hour < 17) return '👋 Good afternoon!'
    return '🌙 Good evening!'
  }

  const getEnergyMessage = () => {
    switch (currentEnergy) {
      case 'full':
        return "You're at full power"
      case 'good':
        return 'You have good energy right now'
      case 'meh':
        return 'Taking it easy today'
      case 'drained':
        return "Let's keep it light"
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <h1 className="text-3xl font-bold text-text-primary">
          {getGreeting()}
        </h1>
        <div className="flex items-center gap-3">
          <EnergyIndicator level={currentEnergy} />
          <span className="text-lg text-gray-600">{getEnergyMessage()}</span>
        </div>
      </motion.div>

      {suggestedTasks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-medium text-text-primary mb-2">
            You're all caught up!
          </h2>
          <p className="text-lg text-gray-600">
            No tasks for right now. Time for a break?
          </p>
        </motion.div>
      ) : (
        <>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary" size={24} />
              <h2 className="text-xl font-medium text-text-primary">
                Perfect for you now:
              </h2>
            </div>

            <motion.div
              className="space-y-3"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
            >
              {suggestedTasks.map((task) => (
                <motion.div
                  key={task.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <TaskCard
                    task={task}
                    onClick={() => console.log('Task clicked:', task.id)}
                    onComplete={() => completeTask(task.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {activeTasks.length > 3 && (
            <Card variant="outlined" padding="md">
              <p className="text-base text-gray-600 mb-3">
                Not feeling it?
              </p>
              <Button
                variant="secondary"
                icon={<RefreshCw size={18} />}
                onClick={() => console.log('Show different tasks')}
              >
                Show different tasks
              </Button>
            </Card>
          )}
        </>
      )}

      {currentEnergy === 'meh' && activeTasks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card variant="default" padding="md" className="bg-teal-50">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <p className="text-base text-gray-700">
                  <strong>Tip:</strong> Your focus time is usually around{' '}
                  {format(new Date().setHours(19, 0), 'h:mm a')} -{' '}
                  I've saved harder tasks for then!
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
