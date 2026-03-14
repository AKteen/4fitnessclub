import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5">
      {/* Top CTA bar */}
      <div className="bg-yellow-400 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-black text-3xl tracking-widest">READY TO START YOUR JOURNEY?</p>
          <Link
            to="/contact"
            className="bg-black text-yellow-400 font-body font-bold text-sm tracking-widest uppercase px-8 py-3 hover:bg-white hover:text-black transition-colors"
          >
            Join Today
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-2">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-5">
            <img
              src="/logo.png"
              alt="4 Fitness Club"
              className="w-14 h-14 object-contain"
            />
            <div>
              <div className="font-display text-white text-2xl tracking-widest leading-none">4 FITNESS</div>
              <div className="font-body text-yellow-400 text-xs font-bold tracking-[0.3em] uppercase mt-0.5">CLUB</div>
            </div>
          </div>

          <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">
            Where limits are broken and champions are built. Join Gokhalenagar Pune's most intense fitness community.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            {['IG', 'FB', 'YT', 'TW'].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 border border-white/10 flex items-center justify-center font-body text-xs text-white/40 hover:border-yellow-400 hover:text-yellow-400 transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="section-tag mb-4">Quick Links</p>
          <div className="flex flex-col gap-2">
            {[
              { to: '/', l: 'Home' },
              { to: '/about', l: 'About Us' },
              { to: '/services', l: 'Services' },
              { to: '/pricing', l: 'Pricing' },
              { to: '/contact', l: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-body text-sm text-white/40 hover:text-yellow-400 transition-colors"
              >
                {item.l}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact info */}
        <div>
          <p className="section-tag mb-4">Contact</p>
          <div className="flex flex-col gap-3 text-sm font-body text-white/40">
            <p>📍 Gokhalenagar, Pune 411005</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ hello@4fitnessclub.in</p>
            <p>🕐 Mon–Sat: 5:00 AM – 11:00 PM<br />Sun: 6:00 AM – 9:00 PM</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs font-body text-white/20">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="4 Fitness Club" className="w-5 h-5 object-contain opacity-30" />
            <p>© {new Date().getFullYear()} 4 Fitness Club. All rights reserved.</p>
          </div>
          <p>Built with passion in Pune 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}