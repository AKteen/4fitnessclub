import { useState } from 'react'

const contactInfo = [
  { label: 'Address', value: '4th Floor, Fitness Tower, Andheri West, Gokhalenagar Pune 411005', icon: '📍' },
  { label: 'Phone', value: '+91 98765 43210', icon: '📞' },
  { label: 'Email', value: 'hello@4fitnessclub.in', icon: '✉️' },
  { label: 'Hours', value: 'Mon–Sat: 5 AM – 11 PM\nSun: 6 AM – 9 PM', icon: '🕐' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    // ─── EmailJS Integration ───────────────────────────────────────────────
    // 1. Go to https://emailjs.com and create a free account
    // 2. Create an Email Service (Gmail, Outlook, etc.)
    // 3. Create an Email Template with variables: {{name}}, {{phone}}, {{email}}, {{interest}}, {{message}}
    // 4. Get your Service ID, Template ID, and Public Key
    // 5. Replace the placeholders below:
    //
    // import emailjs from '@emailjs/browser'
    // await emailjs.send(
    //   'YOUR_SERVICE_ID',
    //   'YOUR_TEMPLATE_ID',
    //   { ...form },
    //   'YOUR_PUBLIC_KEY'
    // )
    // ──────────────────────────────────────────────────────────────────────

    // Simulated success for now — remove this when EmailJS is set up
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setForm({ name: '', phone: '', email: '', interest: '', message: '' })
  }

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
          <span className="section-tag">Get In Touch</span>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] leading-none tracking-wider text-white">
            LET'S TALK<br /><span className="text-yellow">FITNESS.</span>
          </h1>
          <p className="font-body text-white/40 text-lg mt-6 max-w-lg leading-relaxed">
            Questions about memberships, classes, or just want to see the facility? We're here.
          </p>
        </div>
      </section>

      {/* Contact layout */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left: Info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <h2 className="font-display text-3xl text-white tracking-wider mb-6">CONTACT INFO</h2>
              <div className="flex flex-col gap-6">
                {contactInfo.map((c) => (
                  <div key={c.label} className="flex gap-4">
                    <span className="text-xl shrink-0 mt-0.5">{c.icon}</span>
                    <div>
                      <p className="font-body font-700 text-yellow text-xs tracking-widest uppercase mb-1">
                        {c.label}
                      </p>
                      <p className="font-body text-white/50 text-sm whitespace-pre-line leading-relaxed">
                        {c.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="bg-[#111] border border-white/5 h-56 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-yellow/2" />
              {/* Replace src with real Google Maps embed URL */}
              <iframe
                title="4 Fitness Club Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.6!2d72.8311!3d19.1136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA2JzQ5LjAiTiA3MsKwNDknNTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                className="w-full h-full border-0 opacity-60"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Quick actions */}
            <div className="flex flex-col gap-3">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 bg-[#111] border border-white/5 px-5 py-4 hover:border-yellow/30 hover:bg-[#151515] transition-all group"
              >
                <span className="text-xl">📞</span>
                <div>
                  <p className="font-body font-700 text-white text-sm group-hover:text-yellow transition-colors">
                    Call Us Now
                  </p>
                  <p className="font-body text-white/30 text-xs">+91 98765 43210</p>
                </div>
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#111] border border-white/5 px-5 py-4 hover:border-[#25D366]/30 hover:bg-[#151515] transition-all group"
              >
                <span className="text-xl">💬</span>
                <div>
                  <p className="font-body font-700 text-white text-sm group-hover:text-[#25D366] transition-colors">
                    WhatsApp Us
                  </p>
                  <p className="font-body text-white/30 text-xs">Quick response guaranteed</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 bg-[#111] border border-white/5 p-10">
            <h2 className="font-display text-3xl text-white tracking-wider mb-8">SEND A MESSAGE</h2>

            {status === 'success' ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-yellow/10 border border-yellow/30 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">✓</span>
                </div>
                <h3 className="font-display text-3xl text-yellow tracking-wider mb-3">MESSAGE SENT!</h3>
                <p className="font-body text-white/40 text-sm">
                  We'll get back to you within 24 hours. Can't wait? Call us directly.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 border border-yellow/30 text-yellow font-body text-xs tracking-widest uppercase px-6 py-3 hover:bg-yellow/10 transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-xs text-white/40 tracking-widest uppercase block mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      className="w-full px-4 py-3 font-body text-sm bg-[#1a1a1a] border border-white/10 text-white placeholder:text-white/20 focus:border-yellow outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs text-white/40 tracking-widest uppercase block mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 font-body text-sm bg-[#1a1a1a] border border-white/10 text-white placeholder:text-white/20 focus:border-yellow outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs text-white/40 tracking-widest uppercase block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 font-body text-sm bg-[#1a1a1a] border border-white/10 text-white placeholder:text-white/20 focus:border-yellow outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="font-body text-xs text-white/40 tracking-widest uppercase block mb-2">
                    I'm interested in
                  </label>
                  <select
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 font-body text-sm bg-[#1a1a1a] border border-white/10 text-white focus:border-yellow outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select an option</option>
                    <option value="membership">General Membership</option>
                    <option value="personal">Personal Training</option>
                    <option value="classes">Group Classes</option>
                    <option value="trial">Free Trial Week</option>
                    <option value="corporate">Corporate Package</option>
                    <option value="other">Something Else</option>
                  </select>
                </div>

                <div>
                  <label className="font-body text-xs text-white/40 tracking-widest uppercase block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit about your fitness goals..."
                    className="w-full px-4 py-3 font-body text-sm bg-[#1a1a1a] border border-white/10 text-white placeholder:text-white/20 focus:border-yellow outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="bg-yellow text-black font-body font-700 text-sm tracking-widest uppercase py-4 hover:bg-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message →'}
                </button>

                <p className="font-body text-white/20 text-xs text-center">
                  We respond within 24 hours · Your info is never shared
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
