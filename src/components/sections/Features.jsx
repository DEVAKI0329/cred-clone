import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import GlassCard from '../ui/GlassCard'
import FeatureIcon from '../ui/FeatureIcon'
import Container from '../ui/Container'
import { features } from '../../data/content'
import { staggerContainer, staggerItem } from '../../utils/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function Features() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="features" className="section-padding relative" aria-labelledby="features-heading">
      <Container width="narrow" className="px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Features"
          title="Everything you need, nothing you don't"
          description="Built for speed, security, and sophistication. Every feature earns its place on your home screen."
        />

        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-6 sm:grid-cols-2"
          role="list"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={reduced ? undefined : staggerItem} role="listitem">
              <GlassCard className="h-full">
                <FeatureIcon name={feature.icon} className="mb-5" />
                <h3 className="text-lg font-medium text-cream">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
