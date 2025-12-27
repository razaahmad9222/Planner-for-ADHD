import { EnergyLevel } from '@/types'

interface EnergyIndicatorProps {
  level: EnergyLevel
  showLabel?: boolean
}

const ENERGY_CONFIG = {
  full: {
    label: 'Full energy',
    color: 'text-primary',
    emoji: '🔋',
  },
  good: {
    label: 'Good energy',
    color: 'text-success',
    emoji: '💪',
  },
  meh: {
    label: 'Medium energy',
    color: 'text-amber-500',
    emoji: '😐',
  },
  drained: {
    label: 'Low energy',
    color: 'text-danger',
    emoji: '😴',
  },
}

export function EnergyIndicator({ level, showLabel = true }: EnergyIndicatorProps) {
  const config = ENERGY_CONFIG[level]

  return (
    <div className="flex items-center gap-2">
      <span className="text-2xl">{config.emoji}</span>
      {showLabel && (
        <span className={`text-base font-medium ${config.color}`}>
          {config.label}
        </span>
      )}
    </div>
  )
}
