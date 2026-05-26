import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { hoverLift } from '../../utils/motion'
import { cn } from '../../utils/cn'

export default function GlassCard({
  children,
  className = '',
  hover = true,
  ...props
}) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      className={cn('glass-card p-6 sm:p-8', className)}
      whileHover={hover && !reduced ? hoverLift(reduced) : undefined}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
