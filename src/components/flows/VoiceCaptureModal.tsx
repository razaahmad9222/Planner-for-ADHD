import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, X, Check, Edit } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useTaskStore } from '@/stores/taskStore'
import { parseTaskFromText } from '@/lib/ai/taskParser'
import { format } from 'date-fns'

interface VoiceCaptureModalProps {
  isOpen: boolean
  onClose: () => void
}

type CaptureState = 'listening' | 'processing' | 'confirming' | 'success'

export function VoiceCaptureModal({ isOpen, onClose }: VoiceCaptureModalProps) {
  const [state, setState] = useState<CaptureState>('listening')
  const [transcript, setTranscript] = useState('')
  const [parsedTask, setParsedTask] = useState<any>(null)
  const addTask = useTaskStore((s) => s.addTask)

  useEffect(() => {
    if (isOpen) {
      setState('listening')
      setTranscript('')
      setParsedTask(null)
      startListening()
    }
  }, [isOpen])

  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.continuous = false
      recognition.interimResults = true
      recognition.lang = 'en-US'

      recognition.onresult = (event: any) => {
        const current = event.resultIndex
        const transcriptText = event.results[current][0].transcript
        setTranscript(transcriptText)
      }

      recognition.onend = () => {
        if (transcript) {
          handleDoneSpeaking()
        }
      }

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setTranscript('Demo: Email Sarah about the proposal by Friday')
        setTimeout(() => handleDoneSpeaking(), 1000)
      }

      try {
        recognition.start()
      } catch (error) {
        console.error('Failed to start recognition:', error)
        setTranscript('Demo: Email Sarah about the proposal by Friday')
        setTimeout(() => handleDoneSpeaking(), 1000)
      }
    } else {
      setTranscript('Demo: Email Sarah about the proposal by Friday')
      setTimeout(() => handleDoneSpeaking(), 1000)
    }
  }

  const handleDoneSpeaking = () => {
    setState('processing')
    
    setTimeout(() => {
      const parsed = parseTaskFromText(transcript)
      setParsedTask(parsed)
      setState('confirming')
    }, 1500)
  }

  const handleConfirm = () => {
    if (parsedTask) {
      addTask(parsedTask)
      setState('success')
      setTimeout(() => {
        onClose()
      }, 1500)
    }
  }

  const handleEdit = () => {
    setState('listening')
    setTranscript('')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <Card padding="lg">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              {state === 'listening' && (
                <div className="text-center py-8">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-block mb-6"
                  >
                    <Mic size={64} className="text-primary" />
                  </motion.div>

                  <h2 className="text-2xl font-medium mb-4">Listening...</h2>

                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-primary rounded-full"
                        animate={{
                          height: ['20px', '40px', '20px'],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>

                  {transcript && (
                    <p className="text-lg text-gray-700 mb-6">"{transcript}"</p>
                  )}

                  <Button onClick={handleDoneSpeaking} disabled={!transcript}>
                    Done Speaking
                  </Button>
                </div>
              )}

              {state === 'processing' && (
                <div className="text-center py-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="inline-block mb-6"
                  >
                    ✨
                  </motion.div>

                  <h2 className="text-2xl font-medium">Processing...</h2>
                </div>
              )}

              {state === 'confirming' && parsedTask && (
                <div className="py-4">
                  <h2 className="text-2xl font-medium mb-4">✨ Got it! I found:</h2>

                  <Card variant="outlined" padding="md" className="mb-6">
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-xl font-medium text-text-primary">
                          {parsedTask.title}
                        </h3>
                      </div>

                      <div className="text-base text-gray-600 space-y-2">
                        {parsedTask.dueDate && (
                          <div>
                            <strong>Due:</strong> {format(parsedTask.dueDate, 'EEEE, MMM d')}
                          </div>
                        )}
                        <div>
                          <strong>Time needed:</strong> ~{parsedTask.estimatedMinutes} minutes
                        </div>
                        <div>
                          <strong>Priority:</strong> {parsedTask.priority}
                        </div>
                        {parsedTask.tags.length > 0 && (
                          <div>
                            <strong>Tags:</strong> {parsedTask.tags.join(', ')}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>

                  <div className="flex gap-3">
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleConfirm}
                      icon={<Check size={20} />}
                    >
                      Looks Good
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleEdit}
                      icon={<Edit size={20} />}
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              )}

              {state === 'success' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 0.5,
                    }}
                    className="text-6xl mb-4"
                  >
                    ✓
                  </motion.div>

                  <h2 className="text-2xl font-medium text-primary">Added!</h2>

                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(10)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{
                          x: '50%',
                          y: '50%',
                          scale: 0,
                          opacity: 1,
                        }}
                        animate={{
                          x: `${50 + (Math.random() - 0.5) * 100}%`,
                          y: `${50 + (Math.random() - 0.5) * 100}%`,
                          scale: 1,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.05,
                        }}
                        className="absolute text-2xl"
                      >
                        {['🎉', '✨', '⭐', '🌟'][i % 4]}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
