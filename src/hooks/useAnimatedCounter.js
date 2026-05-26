import { useEffect, useState } from 'react'

export function useAnimatedCounter(end, isActive, duration = 2000, decimals = 0) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return

    let startTime
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * end
      setCount(decimals > 0 ? Number(current.toFixed(decimals)) : Math.floor(current))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, isActive, duration, decimals])

  return count
}
