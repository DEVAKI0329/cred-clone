import { motion } from 'framer-motion'
import Button from '../ui/Button'
import StatCounter from '../ui/StatCounter'
import AppStoreBadges from '../ui/AppStoreBadges'
import Container from '../ui/Container'
import { stats } from '../../data/content'
import { site } from '../../config/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { fadeUp, motionSafe } from '../../utils/motion'

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const variants = motionSafe(fadeUp, reduced)

  const floatAnim = reduced
    ? {}
    : { animate: { y: [0, -12, 0] }, transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden pt-28 sm:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden />
      <div className="pointer-events-none absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-gold/10 blur-[100px]" aria-hidden />

      <Container width="wide" className="relative px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-muted backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" aria-hidden />
            Trusted by 12M+ creditworthy members
          </motion.div>

          <motion.h1
            id="hero-heading"
            custom={0.12}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Rewards crafted for those who{' '}
            <span className="text-gradient-gold italic">pay on time</span>
          </motion.h1>

          <motion.p
            custom={0.24}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {site.name} is the premium fintech experience for India&apos;s most
            creditworthy. Unlock exclusive rewards, pay bills effortlessly, and
            elevate every transaction.
          </motion.p>

          <motion.div
            custom={0.36}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button variant="primary" size="lg" href="#download">
              Download {site.name}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
            <Button variant="secondary" size="lg" href="#how-it-works">
              See how it works
            </Button>
          </motion.div>

          <motion.div
            custom={0.48}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="mt-8"
          >
            <AppStoreBadges />
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 0.5, duration: reduced ? 0.2 : 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-lg sm:mt-20 lg:max-w-xl"
        >
          <motion.div {...floatAnim} className="glass-card overflow-hidden p-1">
            <div className="relative aspect-[1.6/1] overflow-hidden rounded-xl bg-gradient-to-br from-surface via-ink to-void p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,169,98,0.25),transparent_50%)]" aria-hidden />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
                      Platinum Member
                    </p>
                    <p className="mt-1 font-display text-2xl tabular-nums text-cream sm:text-3xl">
                      ₹ 4,82,150
                    </p>
                    <p className="text-xs text-muted">Available rewards</p>
                  </div>
                  <div className="h-10 w-14 rounded bg-gradient-to-br from-gold-light to-gold opacity-90" aria-hidden />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted">AUREX score</span>
                    <span className="font-medium tabular-nums text-emerald-400">847</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={84} aria-valuemin={0} aria-valuemax={100} aria-label="Credit score progress">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: reduced ? '84%' : '84%' }}
                      transition={{ delay: reduced ? 0 : 1.2, duration: reduced ? 0 : 1.2, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                    />
                  </div>
                </div>
                <p className="font-mono text-sm tracking-[0.3em] text-cream/60" aria-label="Card ending 4892">
                  •••• •••• •••• 4892
                </p>
              </div>
            </div>
          </motion.div>

          {!reduced && (
            <>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -right-4 top-1/4 hidden rounded-xl border border-white/10 bg-surface/90 px-4 py-3 shadow-glass backdrop-blur-xl sm:block lg:-right-12"
              >
                <p className="text-xs text-muted">Cashback earned</p>
                <p className="text-lg font-medium tabular-nums text-gold">+ ₹12,400</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-4 bottom-1/4 hidden rounded-xl border border-white/10 bg-surface/90 px-4 py-3 shadow-glass backdrop-blur-xl sm:block lg:-left-12"
              >
                <p className="text-xs text-muted">Bills paid</p>
                <p className="text-lg font-medium tabular-nums text-cream">24 this month</p>
              </motion.div>
            </>
          )}
        </motion.div>

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 border-t border-white/[0.06] pt-12 sm:grid-cols-4 sm:gap-4">
          {stats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              decimals={stat.decimals ?? 0}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
