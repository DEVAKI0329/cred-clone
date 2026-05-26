import { trustPartners } from '../../data/content'

export default function TrustBar() {
  const items = [...trustPartners, ...trustPartners]

  return (
    <section
      className="relative border-y border-white/[0.06] bg-ink/40 py-8"
      aria-label="Trusted partners"
    >
      <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
        Trusted by leading financial institutions
      </p>
      <div className="relative overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-12 px-6 motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-8">
          {items.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 font-display text-lg tracking-wide text-cream/30 transition-colors hover:text-cream/50 sm:text-xl"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
