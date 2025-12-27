import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Target, List, TrendingUp, Settings, AlertTriangle } from 'lucide-react'
import { NowView } from './components/flows/NowView'
import { ProgressView } from './components/flows/ProgressView'
import { CrisisModeView } from './components/flows/CrisisModeView'
import { VoiceCaptureModal } from './components/flows/VoiceCaptureModal'
import { EnergyCheckIn } from './components/flows/EnergyCheckIn'
import { FloatingActionButton } from './components/ui/FloatingActionButton'
import { Button } from './components/ui/Button'
import clsx from 'clsx'

type View = 'now' | 'all' | 'progress' | 'settings'

function App() {
  const [currentView, setCurrentView] = useState<View>('now')
  const [showVoiceCapture, setShowVoiceCapture] = useState(false)
  const [showCrisisMode, setShowCrisisMode] = useState(false)
  const [showEnergyCheckIn, setShowEnergyCheckIn] = useState(false)

  useEffect(() => {
    const hasCheckedEnergyToday = localStorage.getItem('energy_check_today')
    const today = new Date().toDateString()

    if (hasCheckedEnergyToday !== today) {
      setTimeout(() => {
        setShowEnergyCheckIn(true)
      }, 2000)
    }
  }, [])

  const handleEnergyCheckInComplete = () => {
    setShowEnergyCheckIn(false)
    const today = new Date().toDateString()
    localStorage.setItem('energy_check_today', today)
  }

  const tabs = [
    { id: 'now', label: 'Now', icon: Target },
    { id: 'all', label: 'All', icon: List },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'settings', label: 'More', icon: Settings },
  ] as const

  return (
    <div className="min-h-screen bg-neutral">
      <AnimatePresence mode="wait">
        {showCrisisMode ? (
          <CrisisModeView onExit={() => setShowCrisisMode(false)} />
        ) : (
          <div className="pb-20">
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
              <div className="max-w-2xl mx-auto p-4">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-primary">
                    ADHD Planner
                  </h1>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setShowCrisisMode(true)}
                    icon={<AlertTriangle size={16} />}
                  >
                    Crisis Mode
                  </Button>
                </div>
              </div>
            </header>

            <main className="py-6">
              <AnimatePresence mode="wait">
                {currentView === 'now' && (
                  <motion.div
                    key="now"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <NowView />
                  </motion.div>
                )}

                {currentView === 'all' && (
                  <motion.div
                    key="all"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="max-w-2xl mx-auto p-4 text-center"
                  >
                    <div className="text-6xl mb-4">📋</div>
                    <h2 className="text-2xl font-medium text-text-primary">
                      All Tasks View
                    </h2>
                    <p className="text-lg text-gray-600 mt-2">
                      Coming soon! This will show all your tasks with filtering and search.
                    </p>
                  </motion.div>
                )}

                {currentView === 'progress' && (
                  <motion.div
                    key="progress"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <ProgressView />
                  </motion.div>
                )}

                {currentView === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="max-w-2xl mx-auto p-4 text-center"
                  >
                    <div className="text-6xl mb-4">⚙️</div>
                    <h2 className="text-2xl font-medium text-text-primary">
                      Settings
                    </h2>
                    <p className="text-lg text-gray-600 mt-2">
                      Coming soon! Customize your experience here.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
              <div className="max-w-2xl mx-auto px-4 py-2">
                <div className="flex items-center justify-around">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    const isActive = currentView === tab.id

                    return (
                      <button
                        key={tab.id}
                        onClick={() => setCurrentView(tab.id)}
                        className={clsx(
                          'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all',
                          isActive
                            ? 'text-primary bg-primary/10'
                            : 'text-gray-500 hover:text-gray-700'
                        )}
                      >
                        <Icon size={24} />
                        <span className="text-sm font-medium">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </nav>

            <FloatingActionButton
              onClick={() => setShowVoiceCapture(true)}
            />
          </div>
        )}
      </AnimatePresence>

      <VoiceCaptureModal
        isOpen={showVoiceCapture}
        onClose={() => setShowVoiceCapture(false)}
      />

      <AnimatePresence>
        {showEnergyCheckIn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-2xl p-6"
            >
              <EnergyCheckIn onComplete={handleEnergyCheckInComplete} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
