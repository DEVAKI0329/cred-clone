import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import Container from '../ui/Container'
import { testimonials } from '../../data/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE_OUT_EXPO } from '../../utils/motion'

const INTERVAL_MS = 6000

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()

  const goTo = useCallback((index) => {
    setDirection(index > active ? 1 : -1)
    setActive(index)
  }, [active])

  const next = useCallback(() => {
    setDirection(1)
    setActive((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (paused || reduced) return
    const timer = setInterval(next, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [next, paused, reduced])

  const slideVariants = reduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
        center: { opacity: 1, x: 0 },
        exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
      }

  const current = testimonials[active]

  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden bg-ink/50"
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
    >
      <Container width="narrow" className="px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Stories"
          title="Loved by India's creditworthy"
          description="Real members. Real rewards. Real impact on how they manage money."
        />

        <div
          className="relative mx-auto max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="glass-card min-h-[300px] p-8 sm:p-12">
            <svg
              className="mb-6 h-8 w-8 text-gold/40"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.016 3.016 0 01-3.016 3.016c-1.798 0-3.016-1.32-3.016-3.016 0-1.33.98-2.475 2.303-2.784zm12 0C15.553 16.227 15 15 15 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.016 3.016 0 01-3.016 3.016c-1.798 0-3.016-1.32-3.016-3.016 0-1.33.98-2.475 2.303-2.784z" />
            </svg>

            <div className="relative min-h-[140px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={active}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduced ? 0.15 : 0.4, ease: EASE_OUT_EXPO }}
                >
                  <blockquote>
                    <p
                      id="testimonials-heading"
                      className="font-display text-xl leading-relaxed text-cream sm:text-2xl"
                    >
                      &ldquo;{current.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-sm font-medium text-gold"
                      aria-hidden
                    >
                      {current.avatar}
                    </div>
                    <div>
                      <cite className="not-italic font-medium text-cream">{current.name}</cite>
                      <p className="text-sm text-muted">{current.role}</p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls={`testimonial-panel-${i}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 ${
                    i === active ? 'w-8 bg-gold' : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                >
                  <span className="sr-only">Testimonial {i + 1}</span>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
