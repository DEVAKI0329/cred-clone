import { site } from '../../config/site'
import { cn } from '../../utils/cn'

function StoreBadge({ href, label, sublabel, children }) {
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center gap-3 rounded-xl border border-white/10',
        'bg-white/[0.04] px-4 py-2.5 backdrop-blur-sm transition-all duration-300',
        'hover:border-white/20 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50',
      )}
      aria-label={label}
    >
      {children}
      <span className="text-left">
        <span className="block text-[10px] uppercase tracking-wider text-muted group-hover:text-cream/80">
          {sublabel}
        </span>
        <span className="block text-sm font-medium text-cream">{label}</span>
      </span>
    </a>
  )
}

export default function AppStoreBadges({ className = '' }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-3 sm:justify-start', className)}>
      <StoreBadge href={site.appStore.ios} sublabel="Download on the" label="App Store">
        <svg className="h-7 w-7 text-cream" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
      </StoreBadge>
      <StoreBadge href={site.appStore.android} sublabel="Get it on" label="Google Play">
        <svg className="h-7 w-7 text-cream" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.403 1.403 0 01-.995-2.392V4.206a1.403 1.403 0 01.994-2.392zm12.35 8.409l2.523-2.523 1.35 1.35-2.523 2.523-1.35-1.35zm2.523 5.232l-2.523-2.523 1.35-1.35 2.523 2.523-1.35 1.35zM16.96 12l5.04-5.04a1.403 1.403 0 012.392.995v14.09a1.403 1.403 0 01-2.392.995L16.96 12z" />
        </svg>
      </StoreBadge>
    </div>
  )
}
