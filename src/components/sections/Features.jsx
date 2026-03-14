const features = [
  {
    num: '01',
    title: 'Elite Equipment',
    desc: 'Over 200 pieces of premium Technogym and Precor equipment. Always maintained, never waiting.',
    icon: '⚡',
  },
  {
    num: '02',
    title: 'Expert Trainers',
    desc: 'Our 15+ certified coaches build personalized plans that actually work — not just generic routines.',
    icon: '🏆',
  },
  {
    num: '03',
    title: 'Open Early, Close Late',
    desc: 'Doors open at 5 AM. We close at 11 PM. Your schedule won\'t be an excuse anymore.',
    icon: '🕐',
  },
  {
    num: '04',
    title: 'Science-Backed Nutrition',
    desc: 'In-house nutrition counseling and meal planning to complement every workout.',
    icon: '🥗',
  },
  {
    num: '05',
    title: 'Community First',
    desc: 'Group challenges, leaderboards, and a culture that makes skipping the gym feel wrong.',
    icon: '🔥',
  },
  {
    num: '06',
    title: 'Progress Tracking',
    desc: 'Monthly body composition analysis and fitness assessments. Data drives results.',
    icon: '📊',
  },
]

export default function Features() {
  return (
    <section className="bg-[#0d0d0d] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="section-tag">Why 4 Fitness Club</span>
            <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-wider text-white">
              BUILT FOR<br />
              <span className="text-yellow">RESULTS.</span>
            </h2>
          </div>
          <p className="font-body text-white/40 max-w-xs text-sm leading-relaxed">
            We're not a hotel gym. Every inch of this space was designed around one thing — making you stronger.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {features.map((f) => (
            <div
              key={f.num}
              className="bg-[#0d0d0d] p-8 group hover:bg-[#111] transition-colors card-lift"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-display text-5xl text-white/5 group-hover:text-yellow/10 transition-colors tracking-wider">
                  {f.num}
                </span>
                <span className="text-2xl">{f.icon}</span>
              </div>
              <h3 className="font-display text-2xl text-white tracking-wider mb-3 group-hover:text-yellow transition-colors">
                {f.title}
              </h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">
                {f.desc}
              </p>
              <div className="mt-6 w-8 h-0.5 bg-yellow/30 group-hover:w-16 group-hover:bg-yellow transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
