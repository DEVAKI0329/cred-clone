import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import Container from '../ui/Container'
import { howItWorks } from '../../data/content'
import { staggerContainer, staggerItem } from '../../utils/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function HowItWorks() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="how-it-works" className="section-padding relative" aria-labelledby="how-heading">
      <Container width="narrow" className="px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How it works"
          title="Three steps to premium rewards"
          description="From signup to your first exclusive perk—designed to be effortless."
        />

        <motion.ol
          variants={reduced ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="relative grid gap-8 md:grid-cols-3 md:gap-6"
        >
          <div
            className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent md:block"
            aria-hidden
          />
          {howItWorks.map((item) => (
            <motion.li
              key={item.step}
              variants={reduced ? undefined : staggerItem}
              className="relative text-center md:text-left"
            >
              <span className="relative z-10 mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 font-display text-lg text-gold md:mx-0">
                {item.step}
              </span>
              <h3 id={item.step === '01' ? 'how-heading' : undefined} className="text-lg font-medium text-cream">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  )
}
