const trainers = [
  { name: 'Arjun Mehta', role: 'Head Coach — Strength & Conditioning', exp: '10 yrs' },
  { name: 'Priya Sharma', role: 'Yoga & Mobility Specialist', exp: '7 yrs' },
  { name: 'Rahul Nair', role: 'MMA & Combat Coach', exp: '12 yrs' },
  { name: 'Sneha Patil', role: 'HIIT & Nutrition Coach', exp: '6 yrs' },
]

const milestones = [
  { year: '2016', event: 'Founded in Andheri West with 300 sq ft and a dream.' },
  { year: '2018', event: 'Expanded to 5,000 sq ft. Crossed 500 members.' },
  { year: '2020', event: 'Launched online training during lockdown. Kept the community alive.' },
  { year: '2022', event: 'Opened second floor. Added MMA arena and spin studio.' },
  { year: '2024', event: '2,000+ active members. Gokhalenagar Pune\'s most trusted gym.' },
]

export default function About() {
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
        <div className="relative max-w-7xl mx-auto">
          <span className="section-tag">Our Story</span>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] leading-none tracking-wider text-white">
            WE ARE<br /><span className="text-yellow">4 FITNESS</span><br />CLUB.
          </h1>
          <p className="font-body text-white/40 text-lg mt-8 max-w-xl leading-relaxed">
            Born in a small 300 sq ft space in Andheri, built by people who believed that real fitness culture was missing from Gokhalenagar Pune. Eight years later, we're still here — louder, stronger, and growing.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-tag">Our Mission</span>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-wider text-white mb-6">
              FITNESS IS A<br /><span className="text-yellow">LIFESTYLE,</span><br />NOT A PHASE.
            </h2>
            <p className="font-body text-white/40 text-sm leading-relaxed mb-4">
              We don't believe in quick fixes. We believe in building habits that last a lifetime. Every program, every trainer, every square foot of this gym is designed to make sustainable transformation possible.
            </p>
            <p className="font-body text-white/40 text-sm leading-relaxed">
              Our community spans students, entrepreneurs, athletes, and seniors. What unites them is a shared belief: the work you put in here changes everything out there.
            </p>
          </div>
          {/* Values grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { title: 'Discipline', desc: 'Show up. Every day.' },
              { title: 'Integrity', desc: 'No shortcuts, ever.' },
              { title: 'Community', desc: 'Rise together.' },
              { title: 'Results', desc: 'Data, not promises.' },
            ].map((v) => (
              <div key={v.title} className="bg-[#111] border border-white/5 p-6">
                <h3 className="font-display text-2xl text-yellow tracking-wider">{v.title}</h3>
                <p className="font-body text-white/40 text-xs mt-2 tracking-wider uppercase">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <span className="section-tag">Journey</span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-wider text-white mb-16">
            HOW WE GOT HERE
          </h2>
          <div className="flex flex-col gap-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-8 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-yellow flex items-center justify-center shrink-0">
                    <span className="font-display text-black text-base tracking-wider">{m.year.slice(2)}</span>
                  </div>
                  {i < milestones.length - 1 && <div className="w-px flex-1 bg-white/5 mt-0 min-h-[3rem]" />}
                </div>
                <div className="pb-12">
                  <p className="font-body font-700 text-yellow text-xs tracking-widest uppercase mb-2">{m.year}</p>
                  <p className="font-body text-white/60 text-base leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <span className="section-tag">The Team</span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-wider text-white mb-16">
            MEET YOUR <span className="text-yellow">COACHES</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map((t) => (
              <div key={t.name} className="group border border-white/5 bg-[#111] p-6 hover:border-yellow/30 transition-colors card-lift">
                {/* Avatar placeholder */}
                <div className="w-full h-48 bg-yellow/5 border border-white/5 flex items-center justify-center mb-6">
                  <span className="font-display text-6xl text-yellow/20 tracking-wider">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-display text-xl text-white tracking-wider group-hover:text-yellow transition-colors">
                  {t.name}
                </h3>
                <p className="font-body text-white/40 text-xs mt-1 leading-relaxed">{t.role}</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow rounded-full" />
                  <span className="font-body text-xs text-yellow/70">{t.exp} experience</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
