import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCode, FiServer, FiDatabase, FiZap } from 'react-icons/fi'
import { HiOutlineAcademicCap, HiOutlineLocationMarker, HiOutlineMail } from 'react-icons/hi'

const stats = [
  { value: '2+',  label: 'Years Experience',    icon: FiZap,      color: 'from-indigo-500 to-purple-500' },
  { value: '10+', label: 'Projects Delivered',  icon: FiCode,     color: 'from-purple-500 to-pink-500'   },
  { value: '5+',  label: 'Tech Stacks Mastered',icon: FiServer,   color: 'from-pink-500 to-rose-500'     },
  { value: '3+',  label: 'Payment Integrations',icon: FiDatabase, color: 'from-rose-500 to-orange-500'   },
]

const highlights = [
  { icon: FiCode,   text: 'Full-Stack Development',    sub: 'Laravel · React · Node.js' },
  { icon: FiServer, text: 'REST API Architecture',     sub: 'JWT · WebSockets · Socket.io' },
  { icon: FiDatabase, text: 'Database Engineering',   sub: 'MySQL · MongoDB · Optimization' },
  { icon: FiZap,    text: 'Payment & Integrations',    sub: 'Inovio · AeroPay · Third-party APIs' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function About({ theme }) {
  const isDark = theme === 'dark'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-dark-800' : 'bg-white'}`}
    >
      {/* Decorative background */}
      <div className={`orb w-72 h-72 -top-20 right-0 ${isDark ? 'bg-purple-700' : 'bg-purple-200'}`} style={{ opacity: isDark ? 0.08 : 0.2 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          {...fadeUp(0)}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            — Get To Know Me —
          </span>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-slate-900'}`}>
            About <span className="gradient-text">Me</span>
          </h2>
          <p className={`section-subtitle mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Passionate developer building elegant solutions to complex problems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left – Image + Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Profile card */}
            <div className={`relative rounded-2xl overflow-hidden glass p-6 ${isDark ? '' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center gap-5">
                <div
                  className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 profile-glow"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', padding: '2px' }}
                >
                  <div className="w-full h-full rounded-2xl overflow-hidden">
                    <img
                      src="/images/profile.jpg"
                      alt="Ashish Kumar"
                      className="w-full h-full object-cover"
                      onError={e => {
                        e.target.style.display = 'none'
                        e.target.parentElement.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1e1e42,#141428);color:#a5bbfc;font-size:1.5rem;font-weight:700;">AK</div>`
                      }}
                    />
                  </div>
                </div>
                <div>
                  <h3 className={`text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>Ashish Kumar</h3>
                  <p className="text-primary-400 text-sm font-medium">Full-Stack Developer</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="glow-dot" style={{ width: 7, height: 7 }} />
                    <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Available for opportunities</span>
                  </div>
                </div>
              </div>

              <div className={`grid grid-cols-1 gap-2 mt-4 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                {[
                  { icon: HiOutlineLocationMarker, text: 'Yamuna Nagar, Haryana' },
                  { icon: HiOutlineMail,           text: 'ashishkataria112@gmail.com' },
                  { icon: HiOutlineAcademicCap,    text: 'BCA – TRCMT (2021–2024)' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Icon className="text-primary-400 flex-shrink-0" size={15} />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map(({ icon: Icon, text, sub }, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className={`glass rounded-xl p-4 card-hover ${isDark ? '' : 'bg-slate-50 border-slate-200'}`}
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                    style={{ background: 'rgba(99,102,241,0.15)' }}>
                    <Icon className="text-primary-400" size={17} />
                  </div>
                  <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-800'}`}>{text}</p>
                  <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right – Bio + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className={`text-2xl font-bold font-display mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Building the <span className="gradient-text">digital future</span>,
                <br />one feature at a time.
              </h3>
              <div className={`space-y-4 text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <p>
                  I'm a results-driven Full-Stack Developer at{' '}
                  <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>GiniLytics IT Solutions</span>,
                  where I craft scalable web applications using <span className="text-primary-400 font-medium">Laravel</span>,{' '}
                  <span className="text-primary-400 font-medium">React.js</span>, and{' '}
                  <span className="text-primary-400 font-medium">Node.js</span>.
                </p>
                <p>
                  From architecting RESTful APIs and integrating payment gateways
                  (<span className="text-primary-400 font-medium">Inovio, AeroPay</span>) to building real-time chat
                  systems with <span className="text-primary-400 font-medium">WebSockets</span> — I've shipped
                  production-grade solutions across medical, gaming, and education industries.
                </p>
                <p>
                  I specialize in converting legacy monolithic systems into modern{' '}
                  <span className="text-primary-400 font-medium">MERN-based architectures</span>, delivering
                  improved performance, maintainability, and developer experience.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label, icon: Icon, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className={`glass rounded-2xl p-5 card-hover relative overflow-hidden ${isDark ? '' : 'bg-slate-50 border-slate-200'}`}
                >
                  <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full bg-gradient-to-br ${color} opacity-10`} />
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg`}>
                    <Icon className="text-white" size={18} />
                  </div>
                  <p className={`text-3xl font-bold font-display gradient-text`}>{value}</p>
                  <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Let's Talk
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                See My Work
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
