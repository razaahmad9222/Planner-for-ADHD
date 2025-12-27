import { ButtonHTMLAttributes, ReactNode } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  icon?: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  fullWidth = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = 'font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2'

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-teal-600 active:scale-95',
    secondary: 'bg-neutral text-text-primary hover:bg-gray-200 active:scale-95',
    ghost: 'text-text-primary hover:bg-neutral active:scale-95',
    danger: 'bg-danger text-white hover:bg-amber-600 active:scale-95',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-base',
    md: 'px-6 py-3 text-lg',
    lg: 'px-8 py-4 text-xl',
  }

  const disabledClasses = 'opacity-50 cursor-not-allowed'

  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.95 }}
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        disabled && disabledClasses,
        className
      )}
      disabled={disabled}
      type={props.type || 'button'}
      onClick={props.onClick}
    >
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </motion.button>
  )
}
