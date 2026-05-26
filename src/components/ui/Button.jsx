import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-btn-gradient text-ink font-semibold shadow-glow hover:shadow-[0_0_80px_-12px_rgba(201,169,98,0.5)]',
  secondary:
    'border border-white/20 bg-white/5 text-cream backdrop-blur-sm hover:bg-white/10 hover:border-white/30',
  ghost: 'text-cream/80 hover:text-cream hover:bg-white/5',
  outline:
    'border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold/60',
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-lg min-h-[40px]',
  md: 'px-6 py-3 text-sm rounded-xl min-h-[44px]',
  lg: 'px-8 py-4 text-base rounded-xl min-h-[52px]',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    href,
    disabled = false,
    type = 'button',
    ...props
  },
  ref,
) {
  const reduced = usePrefersReducedMotion()
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-medium transition-colors duration-300',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )

  const motionProps = reduced
    ? {}
    : { whileHover: { scale: disabled ? 1 : 1.02 }, whileTap: { scale: disabled ? 1 : 0.98 } }

  if (href && !disabled) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={classes}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  )
})

export default Button
