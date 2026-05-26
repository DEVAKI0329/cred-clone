import { useAnimatedCounter } from '../../hooks/useAnimatedCounter'
import { useInView } from '../../hooks/useInView'

export default function StatCounter({ value, suffix = '', label, decimals = 0 }) {
  const [ref, isInView] = useInView({ threshold: 0.5 })
  const count = useAnimatedCounter(value, isInView, 2200, decimals)

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-medium text-cream sm:text-4xl lg:text-5xl">
        <span className="text-gradient-gold">
          {decimals > 0 ? count.toFixed(decimals) : count}
          {suffix}
        </span>
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}
