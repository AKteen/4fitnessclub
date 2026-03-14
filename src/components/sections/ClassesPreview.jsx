import { Link } from 'react-router-dom'

const classes = [
  {
    name: 'Strength & Conditioning',
    time: 'Mon / Wed / Fri — 6:30 AM',
    level: 'All Levels',
    color: 'border-yellow',
    tag: 'Most Popular',
  },
  {
    name: 'HIIT Blast',
    time: 'Tue / Thu — 7:00 AM & 7:00 PM',
    level: 'Intermediate',
    color: 'border-white/20',
    tag: null,
  },
  {
    name: 'Yoga & Mobility',
    time: 'Daily — 6:00 AM',
    level: 'Beginner Friendly',
    color: 'border-white/20',
    tag: null,
  },
  {
    name: 'Zumba Dance',
    time: 'Mon / Wed / Sat — 8:00 AM',
    level: 'All Levels',
    color: 'border-white/20',
    tag: 'New Batch',
  },
  {
    name: 'MMA & Combat',
    time: 'Tue / Thu / Sat — 5:30 PM',
    level: 'Intermediate',
    color: 'border-white/20',
    tag: null,
  },
  {
    name: 'Spin Cycle',
    time: 'Daily — 6:30 AM & 6:30 PM',
    level: 'All Levels',
    color: 'border-white/20',
    tag: null,
  },
]

export default function ClassesPreview() {
  return (
    <section className="bg-[#0a0a0a] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-tag">What We Offer</span>
          <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-wider text-white">
            FIND YOUR <span className="text-yellow">CLASS</span>
          </h2>
        </div>

        {/* Classes list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {classes.map((c, i) => (
            <div
              key={i}
              className={`border-l-2 ${c.color} bg-[#111] px-6 py-5 flex items-center justify-between group hover:bg-[#151515] transition-colors cursor-pointer`}
            >
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-display text-xl text-white tracking-wider group-hover:text-yellow transition-colors">
                    {c.name}
                  </h3>
                  {c.tag && (
                    <span className="bg-yellow text-black font-body font-700 text-[10px] px-2 py-0.5 uppercase tracking-wider">
                      {c.tag}
                    </span>
                  )}
                </div>
                <p className="font-body text-white/40 text-xs tracking-wider">{c.time}</p>
              </div>
              <div className="text-right">
                <span className="font-body text-xs text-white/30 border border-white/10 px-3 py-1">
                  {c.level}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-3 border border-yellow text-yellow font-body font-700 text-sm tracking-widest uppercase px-8 py-4 hover:bg-yellow hover:text-black transition-colors"
          >
            View Full Schedule
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
