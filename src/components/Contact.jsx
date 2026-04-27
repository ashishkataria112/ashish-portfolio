import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheckCircle } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'ashishkataria112@gmail.com',
    href: 'mailto:ashishkataria112@gmail.com',
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 9050190172',
    href: 'tel:+919050190172',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Yamuna Nagar, Haryana, India',
    href: 'https://maps.google.com/?q=Yamuna+Nagar+Haryana',
    gradient: 'from-purple-500 to-pink-500',
  },
]

const socials = [
  { icon: FiGithub,   href: 'https://github.com/',  label: 'GitHub',   color: '#fff' },
  { icon: FiLinkedin, href: 'https://linkedin.com/', label: 'LinkedIn', color: '#0A66C2' },
  { icon: FiMail,     href: 'mailto:ashishkataria112@gmail.com', label: 'Email', color: '#EA4335' },
]

export default function Contact({ theme }) {
  const isDark = theme === 'dark'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    // Simulate sending (replace with EmailJS or API call)
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 5000)
  }

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 ${
    isDark
      ? 'bg-white/5 border border-white/8 text-white placeholder-slate-500 focus:border-primary-500/60 focus:bg-white/8'
      : 'bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-primary-400 shadow-sm'
  }`

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-dark-900' : 'bg-slate-50'}`}
    >
      <div className={`orb w-96 h-96 top-10 -left-20 ${isDark ? 'bg-indigo-600' : 'bg-indigo-200'}`} style={{ opacity: isDark ? 0.07 : 0.15 }} />
      <div className={`orb w-72 h-72 bottom-10 right-0 ${isDark ? 'bg-purple-600' : 'bg-purple-200'}`} style={{ opacity: isDark ? 0.07 : 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            — Let's Connect —
          </span>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className={`section-subtitle mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Have a project in mind? I'd love to hear about it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left – Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Intro card */}
            <div className={`glass rounded-2xl p-6 relative overflow-hidden ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
              <div className="flex items-center gap-3 mb-3">
                <HiSparkles className="text-primary-400" size={20} />
                <span className={`font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>Let's work together</span>
              </div>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                I'm currently open to full-time roles, freelance projects, and consulting engagements.
                Whether you have a question or just want to say hi — my inbox is always open!
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="glow-dot" />
                <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Usually responds within 24 hours</span>
              </div>
            </div>

            {/* Contact items */}
            {contactInfo.map(({ icon: Icon, label, value, href, gradient }, i) => (
              <motion.a
                key={label}
                href={href}
                target={label !== 'Email' && label !== 'Phone' ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ x: 6 }}
                className={`glass flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group ${
                  isDark ? 'hover:border-primary-500/30' : 'bg-white border-slate-200 shadow-sm hover:border-primary-300'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <Icon className="text-white" size={18} />
                </div>
                <div>
                  <p className={`text-xs mb-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{label}</p>
                  <p className={`text-sm font-medium ${isDark ? 'text-slate-200 group-hover:text-primary-400' : 'text-slate-700 group-hover:text-primary-600'} transition-colors`}>
                    {value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.6 }}
              className={`glass rounded-xl p-4 ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}
            >
              <p className={`text-xs mb-3 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`flex-1 h-10 rounded-xl glass flex items-center justify-center transition-colors ${
                      isDark ? 'text-slate-400 hover:text-primary-400' : 'text-slate-500 hover:text-primary-600 bg-slate-50'
                    }`}
                    aria-label={label}
                  >
                    <Icon size={17} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right – Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className={`glass rounded-2xl p-6 sm:p-8 relative overflow-hidden ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

              <h3 className={`text-xl font-bold font-display mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Send me a message
              </h3>

              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 gap-4"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                    <FiCheckCircle className="text-white" size={28} />
                  </div>
                  <p className={`text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>Message Sent!</p>
                  <p className={`text-sm text-center ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Your Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        Email Address *
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Subject
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project discussion / Job opportunity"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={status !== 'sending' ? { scale: 1.03, y: -2 } : {}}
                    whileTap={status !== 'sending' ? { scale: 0.97 } : {}}
                    className={`btn-primary flex items-center justify-center gap-2 w-full mt-2 disabled:opacity-70 disabled:cursor-not-allowed`}
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
