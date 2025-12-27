import { motion } from 'framer-motion'
import { useTaskStore } from '@/stores/taskStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { X, Clock, Calendar } from 'lucide-react'
import { format } from 'date-fns'

interface CrisisModeViewProps {
  onExit: () => void
}

export function CrisisModeView({ onExit }: CrisisModeViewProps) {
  const getCrisisTasks = useTaskStore((s) => s.getCrisisTasks)
  const completeTask = useTaskStore((s) => s.completeTask)
  const crisisTasks = getCrisisTasks()

  const handleComplete = (taskId: string) => {
    completeTask(taskId)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-b from-red-50 to-orange-50 z-40 overflow-y-auto"
    >
      <div className="max-w-2xl mx-auto p-4 min-h-screen">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">🆘</span>
            <h1 className="text-3xl font-bold text-red-700">CRISIS MODE</h1>
          </div>
          <button
            onClick={onExit}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            aria-label="Exit crisis mode"
          >
            <X size={24} />
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-700 mb-8"
        >
          I've cleared away the noise. Here's what truly matters:
        </motion.p>

        {crisisTasks.length === 0 ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-medium text-text-primary mb-2">
              No urgent tasks!
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              You're doing great. Take a breath.
            </p>
            <Button onClick={onExit}>Exit crisis mode</Button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {crisisTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card
                  variant="elevated"
                  padding="lg"
                  className="border-4 border-danger"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-danger text-white rounded-full flex items-center justify-center text-xl font-bold">
                      {index + 1}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-text-primary mb-3">
                        {task.title}
                      </h3>

                      <div className="flex flex-wrap gap-4 text-base text-gray-600 mb-4">
                        {task.estimatedMinutes && (
                          <div className="flex items-center gap-2">
                            <Clock size={18} />
                            <span>{task.estimatedMinutes} minutes</span>
                          </div>
                        )}

                        {task.dueDate && (
                          <div className="flex items-center gap-2">
                            <Calendar size={18} />
                            <span>
                              {task.dueDate < new Date()
                                ? 'Overdue!'
                                : `Due ${format(task.dueDate, 'MMM d')}`}
                            </span>
                          </div>
                        )}
                      </div>

                      <Button
                        variant="danger"
                        size="lg"
                        fullWidth
                        onClick={() => handleComplete(task.id)}
                      >
                        {index === 0
                          ? '✓ Do this first'
                          : index === 1
                          ? '✓ Then this'
                          : '✓ Finally this'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <Card variant="default" padding="md" className="bg-white/80">
            <p className="text-lg text-gray-700 font-medium">
              Everything else can wait.
            </p>
          </Card>

          <Button
            variant="ghost"
            onClick={onExit}
            className="mt-4"
          >
            Exit crisis mode
          </Button>
        </motion.div>
      </div>
    </motion.div>
  )
}
