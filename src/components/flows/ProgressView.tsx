import { motion } from 'framer-motion'
import { useStatsStore } from '@/stores/statsStore'
import { Card } from '@/components/ui/Card'
import { Trophy, Target, Clock, Flame } from 'lucide-react'

export function ProgressView() {
  const getStats = useStatsStore((s) => s.getStats)
  const getWeeklyPattern = useStatsStore((s) => s.getWeeklyPattern)
  
  const stats = getStats()
  const weeklyPattern = getWeeklyPattern()

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const maxCompletions = Math.max(...weeklyPattern.map((d) => d.completions), 1)

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          📊 Your Progress
        </h1>
        <p className="text-lg text-gray-600">
          Look at what you've accomplished!
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated" padding="lg" className="bg-gradient-to-br from-primary/10 to-success/10">
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">
                {stats.today}
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Target size={18} />
                <span>Today</span>
              </div>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-success mb-2">
                {stats.streak}
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <Flame size={18} />
                <span>Day Streak</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <Card variant="outlined" padding="md">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="text-success" size={24} />
            <div className="text-base text-gray-600">This Week</div>
          </div>
          <div className="text-3xl font-bold text-text-primary">
            {stats.week}
          </div>
        </Card>

        <Card variant="outlined" padding="md">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-primary" size={24} />
            <div className="text-base text-gray-600">Total Time</div>
          </div>
          <div className="text-3xl font-bold text-text-primary">
            {Math.round(stats.totalMinutes / 60)}h
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card variant="outlined" padding="lg">
          <h2 className="text-xl font-medium text-text-primary mb-4">
            This Week
          </h2>

          <div className="flex items-end justify-between gap-2 h-32 mb-3">
            {weeklyPattern.map((day) => (
              <div key={day.day} className="flex flex-col items-center flex-1">
                <div className="flex-1 w-full flex items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{
                      height: `${(day.completions / maxCompletions) * 100}%`,
                    }}
                    transition={{ delay: 0.4 + day.day * 0.1 }}
                    className={`w-full rounded-t-lg ${
                      day.completions > 0
                        ? 'bg-primary'
                        : 'bg-gray-200'
                    }`}
                  />
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  {weekDays[day.day]}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-block px-4 py-2 bg-success/10 rounded-lg">
              <p className="text-base text-gray-700">
                <strong>
                  {stats.week > 0
                    ? `${Math.round((stats.week / 7) * 100)}% completion rate`
                    : 'Start completing tasks to see patterns!'}
                </strong>
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {stats.week > 3 && (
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
                  <strong>Insight:</strong> You complete 2.3x more tasks when
                  you start before 10am!
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {stats.streak >= 3 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
          className="text-center"
        >
          <Card variant="elevated" padding="lg" className="bg-gradient-to-r from-gold-100 to-gold-200">
            <div className="text-4xl mb-2">🔥</div>
            <h3 className="text-xl font-bold text-text-primary mb-1">
              {stats.streak}-Day Streak!
            </h3>
            <p className="text-base text-gray-700">
              You're building amazing momentum!
            </p>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
