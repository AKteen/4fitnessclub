import { Link } from 'react-router-dom'

export default function ContactCTA() {
  return (
    <section className="relative bg-yellow py-28 px-6 overflow-hidden">
      {/* Big background text */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden">
        <span className="font-display text-[20vw] text-black/5 whitespace-nowrap tracking-widest">
          JOIN US
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="font-body font-700 text-black/60 text-xs tracking-[0.3em] uppercase mb-4">
          Limited Spots Available
        </p>
        <h2 className="font-display text-[clamp(3.5rem,9vw,7rem)] leading-none tracking-wider text-black">
          YOUR FIRST<br />WEEK IS FREE.
        </h2>
        <p className="font-body text-black/60 text-lg mt-6 max-w-lg mx-auto">
          No contracts. No commitment. Just show up, train hard, and see why 2000+ people chose us.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Link
            to="/contact"
            className="bg-black text-yellow font-body font-700 text-sm tracking-widest uppercase px-10 py-4 hover:bg-white hover:text-black transition-colors"
          >
            Claim Free Week
          </Link>
          <a
            href="tel:+919876543210"
            className="border-2 border-black text-black font-body font-700 text-sm tracking-widest uppercase px-10 py-4 hover:bg-black hover:text-yellow transition-colors"
          >
            Call Now
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 text-black/50">
          {['No Credit Card', 'No Hidden Fees', 'Cancel Anytime', 'All Equipment Included'].map((t) => (
            <div key={t} className="flex items-center gap-2 font-body text-sm font-600">
              <span className="text-black">✓</span>
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
