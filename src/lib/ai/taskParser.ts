import { Priority, EnergyLevel } from '@/types'
import { addDays, addWeeks, setHours, setMinutes } from 'date-fns'

interface ParsedTask {
  title: string
  description?: string
  priority: Priority
  energyRequired: EnergyLevel
  estimatedMinutes: number
  dueDate?: Date
  tags: string[]
}

const PRIORITY_KEYWORDS = {
  urgent: ['urgent', 'asap', 'immediately', 'critical', 'emergency'],
  high: ['important', 'high priority', 'must', 'need to', 'deadline'],
  medium: ['should', 'need', 'want to'],
  low: ['maybe', 'sometime', 'eventually', 'when I can'],
}

const ENERGY_KEYWORDS = {
  full: ['deep work', 'complex', 'difficult', 'challenging', 'focus'],
  good: ['write', 'plan', 'organize', 'create', 'design'],
  meh: ['review', 'check', 'respond', 'update', 'simple'],
  drained: ['easy', 'quick', 'simple', 'mindless', 'organize'],
}

const TIME_KEYWORDS = {
  5: ['quick', 'brief', 'fast'],
  15: ['short', 'simple'],
  30: ['medium', 'normal'],
  60: ['long', 'detailed', 'thorough'],
  120: ['complex', 'comprehensive', 'deep'],
}

const DATE_PATTERNS = [
  { pattern: /today/i, getDue: () => setHours(setMinutes(new Date(), 0), 17) },
  { pattern: /tomorrow/i, getDue: () => setHours(setMinutes(addDays(new Date(), 1), 0), 17) },
  { pattern: /this friday|friday/i, getDue: () => {
      const now = new Date()
      const daysUntilFriday = (5 - now.getDay() + 7) % 7 || 7
      return setHours(setMinutes(addDays(now, daysUntilFriday), 0), 17)
    }
  },
  { pattern: /next week/i, getDue: () => addWeeks(new Date(), 1) },
  { pattern: /this weekend/i, getDue: () => {
      const now = new Date()
      const daysUntilSaturday = (6 - now.getDay() + 7) % 7 || 7
      return setHours(setMinutes(addDays(now, daysUntilSaturday), 0), 10)
    }
  },
]

const TAG_PATTERNS = [
  { pattern: /email|mail/i, tag: 'email' },
  { pattern: /call|phone/i, tag: 'call' },
  { pattern: /meeting/i, tag: 'meeting' },
  { pattern: /work|project/i, tag: 'work' },
  { pattern: /personal|home/i, tag: 'personal' },
  { pattern: /health|exercise|workout/i, tag: 'health' },
  { pattern: /shopping|buy|purchase/i, tag: 'shopping' },
  { pattern: /bills|pay|payment/i, tag: 'finance' },
]

export function parseTaskFromText(text: string): ParsedTask {
  const lowerText = text.toLowerCase()

  let priority: Priority = 'medium'
  for (const [level, keywords] of Object.entries(PRIORITY_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      priority = level as Priority
      break
    }
  }

  let energyRequired: EnergyLevel = 'good'
  for (const [level, keywords] of Object.entries(ENERGY_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      energyRequired = level as EnergyLevel
      break
    }
  }

  let estimatedMinutes = 15
  for (const [minutes, keywords] of Object.entries(TIME_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      estimatedMinutes = parseInt(minutes)
      break
    }
  }

  let dueDate: Date | undefined
  for (const { pattern, getDue } of DATE_PATTERNS) {
    if (pattern.test(text)) {
      dueDate = getDue()
      break
    }
  }

  const tags: string[] = []
  for (const { pattern, tag } of TAG_PATTERNS) {
    if (pattern.test(text)) {
      tags.push(tag)
    }
  }

  const title = text
    .replace(/\b(today|tomorrow|this friday|next week|this weekend)\b/gi, '')
    .replace(/\b(urgent|asap|important)\b/gi, '')
    .trim()

  return {
    title: title || text,
    priority,
    energyRequired,
    estimatedMinutes,
    dueDate,
    tags,
  }
}

export function suggestSubtasks(taskTitle: string): string[] {
  const lowerTitle = taskTitle.toLowerCase()

  if (lowerTitle.includes('email')) {
    return [
      'Find email address',
      'Draft email',
      'Review and send',
    ]
  }

  if (lowerTitle.includes('presentation') || lowerTitle.includes('slides')) {
    return [
      'Create outline',
      'Design slides',
      'Add content',
      'Practice presentation',
    ]
  }

  if (lowerTitle.includes('report') || lowerTitle.includes('document')) {
    return [
      'Gather information',
      'Create outline',
      'Write draft',
      'Review and edit',
    ]
  }

  if (lowerTitle.includes('meeting')) {
    return [
      'Set agenda',
      'Invite participants',
      'Prepare materials',
    ]
  }

  return [
    'Start task',
    'Make progress',
    'Finish up',
  ]
}
