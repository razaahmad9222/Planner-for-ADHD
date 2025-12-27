import { HTMLAttributes, ReactNode } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'default' | 'outlined' | 'elevated'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  interactive?: boolean
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  interactive = false,
  className,
  ...props
}: CardProps) {
  const baseClasses = 'rounded-2xl transition-all duration-300'

  const variantClasses = {
    default: 'bg-white',
    outlined: 'bg-white border-2 border-neutral',
    elevated: 'bg-white shadow-lg',
  }

  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  }

  const interactiveClasses = 'hover:shadow-md hover:scale-[1.02] cursor-pointer'

  if (interactive) {
    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        whileHover={{ scale: 1.02 }}
        className={clsx(
          baseClasses,
          variantClasses[variant],
          paddingClasses[padding],
          interactiveClasses,
          className
        )}
        onClick={props.onClick}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div
      className={clsx(
        baseClasses,
        variantClasses[variant],
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
