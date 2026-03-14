const services = [
  {
    name: 'Strength & Conditioning',
    desc: 'Barbell, dumbbell, and functional training. Progressive overload programs tailored to your current level.',
    schedule: ['Mon 6:30 AM', 'Wed 6:30 AM', 'Fri 6:30 AM', 'Sat 8:00 AM'],
    duration: '60 min',
    level: 'All Levels',
    icon: '🏋️',
  },
  {
    name: 'HIIT Blast',
    desc: 'High-intensity interval training that burns calories and builds endurance. Fast, brutal, effective.',
    schedule: ['Tue 7:00 AM', 'Thu 7:00 AM', 'Tue 7:00 PM', 'Thu 7:00 PM'],
    duration: '45 min',
    level: 'Intermediate',
    icon: '⚡',
  },
  {
    name: 'Yoga & Mobility',
    desc: 'Flexibility, breath control, and mindfulness. The foundation every athlete needs but most skip.',
    schedule: ['Daily 6:00 AM', 'Mon 7:00 PM', 'Wed 7:00 PM'],
    duration: '60 min',
    level: 'Beginner Friendly',
    icon: '🧘',
  },
  {
    name: 'Zumba Dance',
    desc: 'High-energy dance fitness that doesn\'t feel like a workout — until the next day.',
    schedule: ['Mon 8:00 AM', 'Wed 8:00 AM', 'Sat 8:00 AM'],
    duration: '50 min',
    level: 'All Levels',
    icon: '💃',
  },
  {
    name: 'MMA & Combat',
    desc: 'Boxing, kickboxing, and ground techniques. Train like a fighter, regardless of your goal.',
    schedule: ['Tue 5:30 PM', 'Thu 5:30 PM', 'Sat 5:30 PM'],
    duration: '75 min',
    level: 'Intermediate',
    icon: '🥊',
  },
  {
    name: 'Spin Cycle',
    desc: 'Indoor cycling sessions that destroy your cardio ceiling. Led by coaches who actually push you.',
    schedule: ['Daily 6:30 AM', 'Daily 6:30 PM'],
    duration: '45 min',
    level: 'All Levels',
    icon: '🚴',
  },
  {
    name: 'Personal Training',
    desc: '1-on-1 sessions with a dedicated coach. Full program design, nutrition, and weekly check-ins.',
    schedule: ['By Appointment'],
    duration: '60 min',
    level: 'Customized',
    icon: '🎯',
  },
  {
    name: 'CrossFit WOD',
    desc: 'Workout of the Day. Competitive, community-driven, constantly varied. Show up and earn it.',
    schedule: ['Mon 7:00 AM', 'Wed 7:00 AM', 'Fri 7:00 AM', 'Sun 7:00 AM'],
    duration: '60 min',
    level: 'Advanced',
    icon: '🔥',
  },
]

const amenities = [
  'State-of-the-art cardio zone',
  'Olympic weightlifting platforms',
  'Functional training rig',
  'Dedicated spin studio (20 bikes)',
  'MMA cage & heavy bags',
  'Yoga & stretch studio',
  'Steam room & sauna',
  'Locker rooms & showers',
  'Supplement bar',
  'Free WiFi & music system',
  'Parking available',
  'AC throughout',
]

export default function Services() {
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
          <span className="section-tag">What We Offer</span>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] leading-none tracking-wider text-white">
            CLASSES &<br /><span className="text-yellow">SERVICES</span>
          </h1>
          <p className="font-body text-white/40 text-lg mt-6 max-w-lg leading-relaxed">
            From beginners to elite athletes — we have a class, a coach, and a program built for you.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s) => (
              <div
                key={s.name}
                className="bg-[#111] border border-white/5 p-8 group hover:border-yellow/20 transition-all card-lift"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{s.icon}</span>
                  <span className="font-body text-xs border border-white/10 text-white/30 px-3 py-1">
                    {s.level}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-white tracking-wider mb-2 group-hover:text-yellow transition-colors">
                  {s.name}
                </h3>
                <p className="font-body text-white/40 text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>
                <div className="border-t border-white/5 pt-4 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs font-body text-white/30">
                    <span className="text-yellow">⏱</span>
                    <span>{s.duration} per session</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {s.schedule.map((time) => (
                      <span
                        key={time}
                        className="bg-yellow/5 border border-yellow/10 text-yellow/70 font-body text-xs px-3 py-1"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 px-6 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <span className="section-tag">Facilities</span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-wider text-white mb-16">
            EVERYTHING YOU<br /><span className="text-yellow">NEED. HERE.</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {amenities.map((a) => (
              <div key={a} className="flex items-center gap-4 py-4 border-b border-white/5">
                <div className="w-1.5 h-1.5 bg-yellow rounded-full shrink-0" />
                <span className="font-body text-white/60 text-sm">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6 bg-yellow">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-black leading-none tracking-wider">
            FIRST CLASS FREE. WALK IN TODAY.
          </h2>
          <a
            href="tel:+919876543210"
            className="inline-block mt-8 bg-black text-yellow font-body font-700 text-sm tracking-widest uppercase px-10 py-4 hover:bg-white hover:text-black transition-colors"
          >
            Call to Book +91 98765 43210
          </a>
        </div>
      </section>
    </main>
  )
}
