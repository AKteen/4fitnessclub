import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Starter',
    price: '1,499',
    period: '/month',
    desc: 'Perfect if you\'re just getting started.',
    features: [
      'Access to gym floor (6 AM – 10 PM)',
      '2 group classes per week',
      'Locker room & showers',
      'Free WiFi',
      'Fitness assessment (once)',
    ],
    notIncluded: ['Personal training sessions', 'Nutrition counseling', 'Steam & sauna'],
    highlight: false,
    tag: null,
  },
  {
    name: 'Pro',
    price: '2,499',
    period: '/month',
    desc: 'Our most popular. For serious members.',
    features: [
      'Full gym access (5 AM – 11 PM)',
      'Unlimited group classes',
      'Locker room, showers, steam & sauna',
      '1 personal training session/month',
      'Monthly body composition analysis',
      'Nutrition consultation (once/quarter)',
      'Free WiFi + guest pass (1/month)',
    ],
    notIncluded: ['Daily personal training'],
    highlight: true,
    tag: 'Most Popular',
  },
  {
    name: 'Elite',
    price: '4,999',
    period: '/month',
    desc: 'For those who train like professionals.',
    features: [
      'Full gym access — 24/7',
      'Unlimited all classes including MMA',
      '8 personal training sessions/month',
      'Custom nutrition & meal planning',
      'Weekly progress check-ins',
      'Priority class booking',
      'Unlimited guest passes',
      'Dedicated locker',
    ],
    notIncluded: [],
    highlight: false,
    tag: 'Best Value',
  },
]

const faqs = [
  {
    q: 'Is there a joining fee?',
    a: 'Yes, a one-time joining fee of ₹999 applies. We waive it if you join online through this website.',
  },
  {
    q: 'Can I freeze my membership?',
    a: 'Pro and Elite members can freeze their membership for up to 30 days per year at no charge.',
  },
  {
    q: 'Do you offer quarterly or annual plans?',
    a: 'Yes. Pay quarterly and save 10%. Pay annually and save 20%. Contact us to set it up.',
  },
  {
    q: 'Is there a trial available?',
    a: 'Absolutely. Your first week is completely free — no payment details required. Just walk in.',
  },
  {
    q: 'Can I switch plans later?',
    a: 'Yes, you can upgrade or downgrade at any time. Changes take effect from the next billing cycle.',
  },
]

export default function Pricing() {
  return (
    <main className="pt-20 bg-[#0a0a0a]">
      {/* Hero */}
      <section className="relative py-28 px-6 overflow-hidden border-b border-white/5">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative max-w-7xl mx-auto text-center">
          <span className="section-tag">Membership Plans</span>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] leading-none tracking-wider text-white">
            SIMPLE.<br /><span className="text-yellow">TRANSPARENT.</span>
          </h1>
          <p className="font-body text-white/40 text-lg mt-6 max-w-lg mx-auto">
            No hidden fees. No lock-in contracts. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col border p-8 transition-all ${
                plan.highlight
                  ? 'border-yellow bg-yellow/5 yellow-glow'
                  : 'border-white/5 bg-[#111] hover:border-white/10'
              }`}
            >
              {plan.tag && (
                <div className={`absolute -top-3 left-6 px-4 py-1 font-body font-700 text-xs tracking-widest uppercase ${
                  plan.highlight ? 'bg-yellow text-black' : 'bg-white/10 text-white'
                }`}>
                  {plan.tag}
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-3xl text-white tracking-wider">{plan.name}</h3>
                <p className="font-body text-white/40 text-xs mt-1">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <span className="font-display text-5xl text-yellow tracking-wider">₹{plan.price}</span>
                <span className="font-body text-white/30 text-sm">{plan.period}</span>
              </div>

              <div className="flex flex-col gap-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <span className="text-yellow mt-0.5 shrink-0 text-sm">✓</span>
                    <span className="font-body text-white/60 text-sm">{f}</span>
                  </div>
                ))}
                {plan.notIncluded.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <span className="text-white/20 mt-0.5 shrink-0 text-sm">✗</span>
                    <span className="font-body text-white/20 text-sm line-through">{f}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className={`text-center font-body font-700 text-sm tracking-widest uppercase py-4 transition-colors ${
                  plan.highlight
                    ? 'bg-yellow text-black hover:bg-white'
                    : 'border border-white/20 text-white hover:border-yellow hover:text-yellow'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        {/* Annual note */}
        <p className="text-center font-body text-white/30 text-xs mt-8 tracking-wider">
          Save up to 20% with annual plans · One-time joining fee ₹999 (waived when joining online)
        </p>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <span className="section-tag">Got Questions?</span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-wider text-white mb-16">
            FREQUENTLY<br /><span className="text-yellow">ASKED</span>
          </h2>
          <div className="flex flex-col divide-y divide-white/5">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-6 cursor-pointer list-none">
                <summary className="flex items-center justify-between list-none">
                  <h3 className="font-body font-600 text-white text-base group-hover:text-yellow transition-colors pr-8">
                    {faq.q}
                  </h3>
                  <span className="font-display text-yellow text-xl shrink-0 group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="font-body text-white/40 text-sm leading-relaxed mt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-yellow">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-black leading-none tracking-wider">
            FIRST WEEK FREE. NO CARD NEEDED.
          </h2>
          <Link
            to="/contact"
            className="inline-block mt-8 bg-black text-yellow font-body font-700 text-sm tracking-widest uppercase px-10 py-4 hover:bg-white hover:text-black transition-colors"
          >
            Claim Your Free Week
          </Link>
        </div>
      </section>
    </main>
  )
}
