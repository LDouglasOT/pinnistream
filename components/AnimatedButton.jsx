'use client'

import { motion } from 'framer-motion'

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  className = '',
  ...props
}) {
  const variants = {
    primary: 'bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-glow-green',
    secondary: 'bg-secondary hover:bg-secondary/80 text-foreground',
    outline: 'border border-border text-foreground hover:bg-secondary/30',
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      disabled={disabled}
      onClick={onClick}
      className={`
        font-semibold py-2 px-4 rounded-lg transition-all
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  )
}
