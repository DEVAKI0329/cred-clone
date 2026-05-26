import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import Button from '../ui/Button'
import { rewards } from '../../data/content'

export default function Rewards() {
  return (
    <section id="rewards" className="section-padding relative">
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/5 blur-[100px]" />

      <div className="container-narrow relative">
        <SectionHeader
          eyebrow="Rewards"
          title="Tiers that grow with your discipline"
          description="The more responsibly you pay, the more exclusive your world becomes."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {rewards.map((tier, index) => (
            <motion.div
              key={tier.tier}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className={tier.featured ? 'lg:-mt-4 lg:mb-4' : ''}
            >
              <GlassCard
                className={`h-full bg-gradient-to-b ${tier.accent} ${
                  tier.featured ? 'ring-1 ring-gold/40' : ''
                }`}
                hover
              >
                {tier.featured && (
                  <span className="mb-4 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-medium text-gold">
                    Most popular
                  </span>
                )}
                <p className="text-sm uppercase tracking-wider text-muted">{tier.tier}</p>
                <p className="mt-2 font-display text-4xl text-cream">
                  <span className="text-gradient-gold">{tier.points}</span>
                  <span className="text-lg text-muted"> rewards</span>
                </p>
                <ul className="mt-6 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm text-muted">
                      <svg
                        className="h-4 w-4 shrink-0 text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {perk}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.featured ? 'primary' : 'secondary'}
                  size="md"
                  className="mt-8 w-full"
                >
                  Explore {tier.tier}
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
