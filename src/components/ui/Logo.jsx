import { site } from '../../config/site'
import { cn } from '../../utils/cn'

export default function Logo({ className = '', showText = true, size = 'md' }) {
  const sizes = {
    sm: { box: 'h-8 w-8', icon: 'h-4 w-4', text: 'text-lg' },
    md: { box: 'h-9 w-9', icon: 'h-5 w-5', text: 'text-xl' },
    lg: { box: 'h-11 w-11', icon: 'h-6 w-6', text: 'text-2xl' },
  }
  const s = sizes[size]

  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex items-center justify-center rounded-lg bg-gold/10 ring-1 ring-gold/30',
          s.box,
        )}
        aria-hidden
      >
        <svg className={cn('text-gold', s.icon)} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 19h20L12 2zm0 5.5L17.5 17h-11L12 7.5z" />
        </svg>
      </span>
      {showText && (
        <span className={cn('font-display font-medium tracking-wide text-cream', s.text)}>
          {site.name}
        </span>
      )}
    </span>
  )
}
