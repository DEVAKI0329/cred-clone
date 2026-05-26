import { motion } from 'framer-motion'
import Button from '../ui/Button'
import AppStoreBadges from '../ui/AppStoreBadges'
import Container from '../ui/Container'
import { site } from '../../config/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { fadeUp, motionSafe } from '../../utils/motion'

export default function CTA() {
  const reduced = usePrefersReducedMotion()
  const variants = motionSafe(fadeUp, reduced)

  return (
    <section
      id="download"
      className="section-padding relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,98,0.12),transparent_65%)]" />

      <Container width="narrow" className="relative px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={variants}
          className="glass-card overflow-hidden p-8 text-center sm:p-12 lg:p-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Join {site.name}
          </p>
          <h2
            id="cta-heading"
            className="mt-4 font-display text-3xl font-medium text-cream sm:text-4xl lg:text-5xl"
          >
            Ready to elevate your{' '}
            <span className="text-gradient-gold italic">financial life</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {site.description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="primary" size="lg" href={site.appStore.ios}>
              Get started free
            </Button>
            <Button variant="outline" size="lg" href={`mailto:${site.contact.email}`}>
              Talk to us
            </Button>
          </div>

          <AppStoreBadges className="mt-8" />

          <p className="mt-6 text-xs text-muted">
            No credit card required · RBI compliant · Cancel anytime
          </p>
        </motion.div>
      </Container>
    </section>
  )
}
