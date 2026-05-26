import { navLinks } from '../../data/content'
import { site } from '../../config/site'
import Logo from '../ui/Logo'
import Container from '../ui/Container'

const legal = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Security', href: '#' },
  { label: 'RBI Disclosure', href: '#' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06] bg-ink" role="contentinfo">
      <Container width="wide" className="section-padding !pb-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#" className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50">
              <Logo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.tagline}. Pay smarter, live better.
            </p>
            <a
              href={`mailto:${site.contact.email}`}
              className="mt-4 inline-block text-sm text-gold transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            >
              {site.contact.email}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-medium uppercase tracking-wider text-gold">Explore</p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-cream focus-visible:outline-none focus-visible:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#download" className="text-sm text-muted transition-colors hover:text-cream">
                  Download app
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wider text-gold">Legal</p>
            <ul className="mt-4 space-y-3">
              {legal.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-muted transition-colors hover:text-cream">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wider text-gold">Connect</p>
            <ul className="mt-4 space-y-3">
              {Object.entries(site.social).map(([network, href]) => (
                <li key={network}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm capitalize text-muted transition-colors hover:text-cream"
                  >
                    {network}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-center text-xs text-muted sm:text-left">
            © {year} {site.name} Technologies Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-center text-xs text-muted/80">
            Made for India · RBI compliant · ISO 27001
          </p>
        </div>
      </Container>
    </footer>
  )
}
