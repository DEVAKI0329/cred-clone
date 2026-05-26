export const navLinks = [
  { label: 'Features', href: '#features', id: 'features' },
  { label: 'Benefits', href: '#benefits', id: 'benefits' },
  { label: 'Rewards', href: '#rewards', id: 'rewards' },
  { label: 'Stories', href: '#testimonials', id: 'testimonials' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
]

export const sectionIds = navLinks.map((l) => l.id)

export const trustPartners = [
  'Visa',
  'Mastercard',
  'RuPay',
  'HDFC',
  'ICICI',
  'Axis',
  'SBI',
  'Amex',
]

export const stats = [
  { value: 12, suffix: 'M+', label: 'Active members' },
  { value: 98, suffix: '%', label: 'On-time payments' },
  { value: 4.9, suffix: '', label: 'App store rating', decimals: 1 },
  { value: 500, suffix: 'Cr+', label: 'Rewards unlocked' },
]

export const features = [
  {
    icon: 'shield',
    title: 'Bank-grade security',
    description:
      '256-bit encryption and biometric locks keep every transaction protected.',
  },
  {
    icon: 'zap',
    title: 'Instant settlements',
    description:
      'Pay bills in seconds with zero friction and real-time confirmations.',
  },
  {
    icon: 'sparkles',
    title: 'Smart insights',
    description:
      'AI-powered spend analysis helps you optimize rewards automatically.',
  },
  {
    icon: 'layers',
    title: 'Unified dashboard',
    description:
      'All cards, bills, and rewards in one elegant command center.',
  },
]

export const howItWorks = [
  {
    step: '01',
    title: 'Download & verify',
    description: 'Link your cards securely with RBI-compliant KYC in under 2 minutes.',
  },
  {
    step: '02',
    title: 'Pay bills on time',
    description: 'Set autopay or pay manually—every on-time payment boosts your score.',
  },
  {
    step: '03',
    title: 'Unlock premium rewards',
    description: 'Climb tiers and access exclusive cashback, lounges, and partner perks.',
  },
]

export const benefits = [
  {
    title: 'Exclusive access',
    description: 'Curated experiences from luxury brands, only for members.',
    highlight: 'Members only',
  },
  {
    title: 'Zero hidden fees',
    description: 'Transparent pricing. What you see is what you pay.',
    highlight: 'Always free',
  },
  {
    title: 'Priority support',
    description: '24/7 concierge assistance for every account tier.',
    highlight: '< 2 min response',
  },
]

export const rewards = [
  {
    tier: 'Gold',
    points: '2x',
    perks: ['Lounge access', 'Cashback 5%', 'Partner offers'],
    accent: 'from-amber-500/20 to-amber-900/10',
  },
  {
    tier: 'Platinum',
    points: '5x',
    perks: ['Travel insurance', 'Cashback 12%', 'VIP events'],
    accent: 'from-violet-500/20 to-violet-900/10',
    featured: true,
  },
  {
    tier: 'Black',
    points: '10x',
    perks: ['Private banker', 'Cashback 20%', 'Unlimited lounge'],
    accent: 'from-zinc-400/20 to-zinc-900/10',
  },
]

export const testimonials = [
  {
    quote:
      'AUREX transformed how I manage money. The rewards feel genuinely premium—not gimmicky.',
    name: 'Priya Sharma',
    role: 'Product Designer, Bangalore',
    avatar: 'PS',
  },
  {
    quote:
      'Finally, a fintech app that respects design. Every interaction feels intentional and luxurious.',
    name: 'Arjun Mehta',
    role: 'Founder, Mumbai',
    avatar: 'AM',
  },
  {
    quote:
      'I have saved over ₹2L in rewards last year alone. The tier system actually motivates good habits.',
    name: 'Neha Kapoor',
    role: 'VP Finance, Delhi',
    avatar: 'NK',
  },
  {
    quote:
      'Bill pay, credit score, rewards—all in one place. My financial life has never been this clear.',
    name: 'Rahul Verma',
    role: 'Engineering Lead, Hyderabad',
    avatar: 'RV',
  },
]

export const faqs = [
  {
    question: 'How is AUREX different from other payment apps?',
    answer:
      'AUREX is built for creditworthy members who value design and rewards. We focus on premium experiences, transparent fees, and curated partner benefits—not mass-market discounts.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'Yes. We use bank-grade 256-bit encryption, never sell your data, and comply with RBI guidelines. Biometric authentication adds an extra layer of protection.',
  },
  {
    question: 'How do I unlock higher reward tiers?',
    answer:
      'Tiers are based on on-time payments and credit health. Pay bills through AUREX consistently to move from Gold to Platinum to Black.',
  },
  {
    question: 'Are there any membership fees?',
    answer:
      'AUREX is free to join. Premium concierge and select partner perks are available on Platinum and Black tiers at no extra subscription cost.',
  },
  {
    question: 'Which cards and banks are supported?',
    answer:
      'We support all major Indian banks and credit card networks including Visa, Mastercard, RuPay, and Amex.',
  },
]
