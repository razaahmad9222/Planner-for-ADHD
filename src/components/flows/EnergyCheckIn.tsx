import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEnergyStore } from '@/stores/energyStore'
import { EnergyLevel } from '@/types'

interface EnergyCheckInProps {
  onComplete: () => void
}

const ENERGY_OPTIONS: { level: EnergyLevel; emoji: string; label: string }[] = [
  { level: 'full', emoji: '🔋', label: 'Full' },
  { level: 'good', emoji: '💪', label: 'Good' },
  { level: 'meh', emoji: '😐', label: 'Meh' },
  { level: 'drained', emoji: '😴', label: 'Drained' },
]

export function EnergyCheckIn({ onComplete }: EnergyCheckInProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const setEnergy = useEnergyStore((s) => s.setEnergy)

  const handleSelect = (level: EnergyLevel) => {
    setEnergy(level)
    setIsProcessing(true)

    setTimeout(() => {
      onComplete()
    }, 1200)
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <AnimatePresence>
      {!isProcessing ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-4"
        >
          <div className="text-center mb-6">
            <div className="text-4xl mb-3">☀️</div>
            <h2 className="text-2xl font-medium text-text-primary mb-2">
              Quick vibe check?
            </h2>
            <p className="text-lg text-gray-600">How's your energy?</p>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {ENERGY_OPTIONS.map((option, index) => (
              <motion.button
                key={option.level}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelect(option.level)}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white border-2 border-neutral hover:border-primary transition-colors"
              >
                <div className="text-4xl">{option.emoji}</div>
                <div className="text-base font-medium text-gray-700">
                  {option.label}
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center pt-4"
          >
            <button
              onClick={handleSkip}
              className="text-base text-gray-500 hover:text-gray-700 underline"
            >
              Skip - I'll guess
            </button>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="text-center py-12"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="text-5xl mb-4"
          >
            ✨
          </motion.div>
          <h2 className="text-2xl font-medium text-primary">
            Got it! Adjusting your day...
          </h2>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
