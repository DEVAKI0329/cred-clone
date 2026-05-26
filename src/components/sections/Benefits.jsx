import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import { benefits } from '../../data/content'

export default function Benefits() {
  return (
    <section id="benefits" className="section-padding relative bg-ink/50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,124,246,0.06),transparent_70%)]" />

      <div className="container-narrow relative">
        <SectionHeader
          eyebrow="Benefits"
          title="Membership that actually means something"
          description="Join a community of responsible spenders who get more from every rupee."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-gold/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative rounded-2xl border border-white/[0.06] bg-surface/80 p-8 backdrop-blur-sm">
                <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
                  {benefit.highlight}
                </span>
                <h3 className="mt-5 font-display text-2xl text-cream">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-2xl border border-white/[0.08]"
        >
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs uppercase tracking-wider text-gold">Why AUREX</p>
              <h3 className="mt-3 font-display text-2xl text-cream sm:text-3xl">
                Designed for the 1% who pay their bills on time
              </h3>
              <p className="mt-4 text-sm text-muted">
                We believe great design and great credit deserve great rewards.
                No spam, no clutter—just a refined financial companion.
              </p>
            </div>
            <div className="relative min-h-[240px] bg-gradient-to-br from-gold/10 via-surface to-accent/10 p-8 sm:min-h-[280px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="h-48 w-48 rounded-full border border-dashed border-white/10"
                />
                <div className="absolute flex h-24 w-24 items-center justify-center rounded-full bg-gold/20 ring-1 ring-gold/40">
                  <span className="font-display text-3xl text-gold">A</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
