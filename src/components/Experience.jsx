import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'

const experiences = [
  {
    role: 'Full-Stack Developer',
    company: 'GiniLytics IT Solutions',
    location: 'Yamuna Nagar, Haryana',
    period: '2022 – Present',
    status: 'current',
    description: 'Building and maintaining production-grade web applications across medical, gaming, and education domains using modern full-stack technologies.',
    highlights: [
      'Developed RESTful APIs with Laravel and Node.js, serving mobile and web clients',
      'Integrated Inovio and AeroPay payment gateways with secure transaction handling',
      'Built real-time features using WebSockets and Socket.io for live chat applications',
      'Migrated legacy Laravel monolith to MERN-based microservices architecture',
      'Optimized MySQL queries reducing average response times by 40%',
      'Implemented JWT authentication and role-based access control systems',
      'Collaborated in an Agile environment with daily standups and sprint planning',
    ],
    techStack: ['PHP', 'Laravel', 'React.js', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Socket.io', 'JWT', 'REST API'],
    color: 'from-indigo-500 to-violet-500',
    icon: '🚀',
  },
]

const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Tilak Raj Chadha Institute of Management and Technology',
    period: '2021 – 2024',
    icon: '🎓',
    color: 'from-violet-500 to-purple-500',
  },
  {
    degree: '12th Standard',
    institution: 'S.D Senior Secondary School, Jagadhri',
    period: 'Completed',
    icon: '📚',
    color: 'from-purple-500 to-pink-500',
  },
  {
    degree: '10th Standard',
    institution: 'Saraswati Vidya Mandir School, Jagadhri',
    period: 'Completed',
    icon: '🏫',
    color: 'from-pink-500 to-rose-500',
  },
]

export default function Experience({ theme }) {
  const isDark = theme === 'dark'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-dark-800' : 'bg-white'}`}
    >
      <div className={`orb w-80 h-80 -top-10 left-0 ${isDark ? 'bg-violet-600' : 'bg-violet-200'}`} style={{ opacity: isDark ? 0.07 : 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            — My Journey —
          </span>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className={`section-subtitle mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Building real-world solutions with impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main experience – timeline */}
          <div className="lg:col-span-2 space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className={`relative glass rounded-2xl p-6 sm:p-8 card-hover ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}
              >
                {/* Top gradient bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r ${exp.color}`} />

                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    {exp.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className={`text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>{exp.role}</h3>
                      {exp.status === 'current' && (
                        <span className="flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className={`font-semibold text-primary-400 text-sm`}>{exp.company}</p>
                    <div className={`flex flex-wrap gap-3 mt-2 text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      <span className="flex items-center gap-1">
                        <FiCalendar size={12} /> {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiMapPin size={12} /> {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{exp.description}</p>

                {/* Highlights */}
                <div className="space-y-2.5 mb-6">
                  {exp.highlights.map((h, hi) => (
                    <motion.div
                      key={hi}
                      initial={{ opacity: 0, x: -15 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
                      transition={{ delay: 0.4 + hi * 0.07 }}
                      className="flex items-start gap-3"
                    >
                      <FiCheckCircle className="text-primary-400 flex-shrink-0 mt-0.5" size={14} />
                      <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{h}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className={`pt-5 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                  <p className={`text-xs font-medium mb-3 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Technologies Used</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map(t => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar – Education */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className={`text-lg font-bold font-display mb-5 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                <HiSparkles className="text-primary-400" />
                Education
              </h3>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-5 top-5 bottom-5 w-px timeline-line" />

                <div className="space-y-6">
                  {education.map((edu, i) => (
                    <motion.div
                      key={edu.degree}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                      className="flex gap-4 relative"
                    >
                      {/* Node */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-base flex-shrink-0 z-10 shadow-lg`}
                        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                        {edu.icon}
                      </div>

                      <div className={`flex-1 glass rounded-xl p-4 ${isDark ? '' : 'bg-white border-slate-200'}`}>
                        <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>{edu.degree}</p>
                        <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{edu.institution}</p>
                        <p className={`text-xs mt-2 font-mono ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{edu.period}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Languages card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className={`glass rounded-2xl p-5 ${isDark ? '' : 'bg-white border-slate-200'}`}
            >
              <h4 className={`font-bold text-sm mb-4 ${isDark ? 'text-white' : 'text-slate-800'}`}>Languages</h4>
              <div className="space-y-3">
                {[
                  { lang: 'English', level: 82, flag: '🇬🇧' },
                  { lang: 'Hindi',   level: 100, flag: '🇮🇳' },
                ].map(({ lang, level, flag }) => (
                  <div key={lang}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className={`text-sm flex items-center gap-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {flag} {lang}
                      </span>
                      <span className="text-xs font-mono text-primary-400">{level}%</span>
                    </div>
                    <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${level}%` } : { width: 0 }}
                        transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
