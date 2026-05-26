import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE_OUT_EXPO } from '../../utils/motion'

export default function AnimateInView({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
}) {
  const [ref, isInView] = useInView({ threshold: 0.15, once })
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      animate={
        isInView
          ? reduced
            ? { opacity: 1 }
            : { opacity: 1, y: 0 }
          : reduced
            ? { opacity: 0 }
            : { opacity: 0, y }
      }
      transition={{ duration: reduced ? 0.2 : 0.6, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  )
}
