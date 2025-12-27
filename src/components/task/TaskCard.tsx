import { Task } from '@/types'
import { Card } from '@/components/ui/Card'
import { motion } from 'framer-motion'
import { Clock, Calendar, Tag } from 'lucide-react'
import { format } from 'date-fns'
import clsx from 'clsx'

interface TaskCardProps {
  task: Task
  onClick?: () => void
  onComplete?: () => void
  onSnooze?: () => void
  compact?: boolean
}

const PRIORITY_COLORS = {
  low: 'border-l-gray-400',
  medium: 'border-l-primary',
  high: 'border-l-danger',
  urgent: 'border-l-red-600',
}

export function TaskCard({
  task,
  onClick,
  onComplete,
  compact = false,
}: TaskCardProps) {
  return (
    <Card
      variant="outlined"
      padding={compact ? 'sm' : 'md'}
      interactive
      onClick={onClick}
      className={clsx(
        'border-l-4',
        PRIORITY_COLORS[task.priority],
        'relative overflow-hidden'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="text-lg font-medium text-text-primary mb-2">
            {task.title}
          </h3>

          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            {task.estimatedMinutes && (
              <div className="flex items-center gap-1">
                <Clock size={16} />
                <span>{task.estimatedMinutes} min</span>
              </div>
            )}

            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{format(task.dueDate, 'MMM d')}</span>
              </div>
            )}

            {task.tags.length > 0 && (
              <div className="flex items-center gap-1">
                <Tag size={16} />
                <span>{task.tags[0]}</span>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onComplete?.()
          }}
          className="w-8 h-8 rounded-full border-2 border-primary hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
          aria-label="Complete task"
        >
          ✓
        </button>
      </div>

      {task.rescheduleCount >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 p-2 bg-amber-50 rounded-lg text-sm text-amber-800"
        >
          You've rescheduled this {task.rescheduleCount}x. Still important?
        </motion.div>
      )}
    </Card>
  )
}
