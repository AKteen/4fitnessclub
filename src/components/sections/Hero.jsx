import { Link } from 'react-router-dom'

const stats = [
  { value: '2000+', label: 'Members' },
  { value: '50+', label: 'Classes / Week' },
  { value: '15+', label: 'Expert Trainers' },
  { value: '8 Yrs', label: 'In Business' },
]

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        backgroundImage: `url('/gym1.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 z-0" />

      {/* Yellow accent lines top right */}
      <div className="absolute top-24 right-0 flex flex-col gap-2 pr-0 z-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-yellow-400 h-1"
            style={{ width: `${60 + i * 12}px`, opacity: 1 - i * 0.1 }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-6 pt-28 pb-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Text */}
          <div>
            {/* Logo above tag */}
            <img
              src="/logo.png"
              alt="4 Fitness Club"
              className="w-24 h-auto mb-6 animate-fade-up animate-delay-100"
            />

            <div className="section-tag animate-fade-up animate-delay-100">Gokhalenagar Pune's Premier Gym</div>

            <h1 className="font-display text-[clamp(5rem,12vw,9rem)] leading-none tracking-wider text-white animate-fade-up animate-delay-200">
              BUILD.<br />
              <span className="text-yellow-400">BREAK.</span><br />
              REPEAT.
            </h1>

            <p className="font-body text-white/50 text-lg mt-6 max-w-md leading-relaxed animate-fade-up animate-delay-300">
              Push past every limit. Train with Gokhalenagar Pune's most dedicated coaches and a community that never quits.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 animate-fade-up animate-delay-400">
              <Link
                to="/contact"
                className="bg-yellow-400 text-black font-body font-bold text-sm tracking-widest uppercase px-8 py-4 hover:bg-white transition-colors"
              >
                Start Free Trial
              </Link>
              <Link
                to="/services"
                className="border border-white/20 text-white font-body font-bold text-sm tracking-widest uppercase px-8 py-4 hover:border-yellow-400 hover:text-yellow-400 transition-colors"
              >
                Explore Classes
              </Link>
            </div>

            {/* Trust badge */}
            <div className="flex items-center gap-3 mt-8 animate-fade-up animate-delay-500">
              <div className="flex -space-x-2">
                {['A','B','C','D'].map((l) => (
                  <div key={l} className="w-8 h-8 rounded-full bg-yellow-400/20 border-2 border-black flex items-center justify-center font-body text-xs text-yellow-400 font-bold">
                    {l}
                  </div>
                ))}
              </div>
              <p className="font-body text-white/40 text-sm">
                <span className="text-white font-semibold">2,000+ members</span> already training
              </p>
            </div>
          </div>

          {/* Right: Card */}
          <div className="relative items-center justify-center hidden lg:flex">
            <div className="font-display text-[18rem] leading-none text-white/[0.03] select-none absolute">
              4
            </div>
            <div className="relative z-10 w-80 h-96 border border-white/10 bg-black/30 backdrop-blur-sm flex items-end overflow-hidden">
              {/* Logo inside card */}
              <img
                src="/logo.png"
                alt="4 Fitness Club"
                className="absolute top-5 left-5 w-16 h-auto opacity-80"
              />
              <div className="w-full p-6 bg-gradient-to-t from-black to-transparent">
                <p className="font-display text-2xl text-white tracking-widest">4 FITNESS CLUB</p>
                <p className="font-body text-yellow-400 text-xs tracking-widest uppercase mt-1">Est. 2016 • Gokhalenagar Pune 411005</p>
              </div>
            </div>
            {/* Floating tag */}
            <div className="absolute top-8 right-8 bg-yellow-400 px-4 py-2">
              <p className="font-display text-black text-2xl tracking-wider">#1 GYM</p>
              <p className="font-body text-black/60 text-xs tracking-widest uppercase">in Gokhalenagar</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="py-6 px-8 text-center">
                <div className="font-display text-4xl text-yellow-400 tracking-wider">{s.value}</div>
                <div className="font-body text-white/40 text-xs tracking-widest uppercase mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}