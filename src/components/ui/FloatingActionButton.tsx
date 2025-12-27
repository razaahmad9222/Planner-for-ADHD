import { motion } from 'framer-motion'
import { Mic } from 'lucide-react'

interface FloatingActionButtonProps {
  onClick: () => void
}

export function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <motion.button
      className="fixed bottom-6 right-6 w-16 h-16 bg-primary text-white rounded-full shadow-lg flex items-center justify-center z-50"
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        boxShadow: [
          '0 10px 30px rgba(78, 205, 196, 0.3)',
          '0 10px 40px rgba(78, 205, 196, 0.5)',
          '0 10px 30px rgba(78, 205, 196, 0.3)',
        ],
      }}
      transition={{
        boxShadow: {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
      aria-label="Quick capture task"
    >
      <Mic size={24} />
    </motion.button>
  )
}
