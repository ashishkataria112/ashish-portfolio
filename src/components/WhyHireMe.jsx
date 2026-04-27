import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiZap, FiCode, FiDatabase, FiUsers, FiSearch, FiPackage } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'

const reasons = [
  {
    icon: FiSearch,
    title: 'Strong Problem Solver',
    description: 'I break down complex problems methodically and deliver efficient, maintainable solutions. Debug-first mindset with attention to root causes.',
    gradient: 'from-blue-500 to-cyan-500',
    stat: '100%',
    statLabel: 'Issues Resolved',
  },
  {
    icon: FiCode,
    title: 'Clean Code Advocate',
    description: 'I write readable, well-structured code following SOLID principles and best practices. Your codebase stays maintainable long after delivery.',
    gradient: 'from-indigo-500 to-violet-500',
    stat: 'SOLID',
    statLabel: 'Principles',
  },
  {
    icon: FiZap,
    title: 'API Integration Expert',
    description: 'Deep hands-on experience integrating third-party APIs — payment gateways, identity verification, broadcasting services, and more.',
    gradient: 'from-violet-500 to-purple-500',
    stat: '10+',
    statLabel: 'Integrations',
  },
  {
    icon: FiDatabase,
    title: 'Database Optimization',
    description: 'Skilled in designing efficient schemas, writing optimized queries, and profiling slow operations to dramatically improve application performance.',
    gradient: 'from-purple-500 to-pink-500',
    stat: '40%',
    statLabel: 'Faster Queries',
  },
  {
    icon: FiUsers,
    title: 'Team Collaboration',
    description: 'Experienced in Agile development, code reviews, and cross-functional collaboration. I communicate clearly and deliver on time.',
    gradient: 'from-pink-500 to-rose-500',
    stat: 'Agile',
    statLabel: 'Methodology',
  },
  {
    icon: FiPackage,
    title: 'Full-Stack Versatility',
    description: 'From PHP/Laravel backends to React frontends to Node.js APIs — I adapt quickly across the entire stack and learn new technologies fast.',
    gradient: 'from-rose-500 to-orange-500',
    stat: '5+',
    statLabel: 'Tech Stacks',
  },
]

const testimonialStats = [
  { value: '2+',  label: 'Years in Production',  icon: '🏗️' },
  { value: '10+', label: 'Shipped Projects',       icon: '🚀' },
  { value: '3+',  label: 'Industries Served',      icon: '🌐' },
  { value: '100%',label: 'Commitment',             icon: '💯' },
]

export default function WhyHireMe({ theme }) {
  const isDark = theme === 'dark'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="why-hire"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-dark-800' : 'bg-white'}`}
    >
      {/* Gradient background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`orb w-96 h-96 top-20 -left-20 ${isDark ? 'bg-indigo-600' : 'bg-indigo-200'}`} style={{ opacity: isDark ? 0.08 : 0.15 }} />
        <div className={`orb w-72 h-72 bottom-20 -right-10 ${isDark ? 'bg-purple-600' : 'bg-purple-200'}`} style={{ opacity: isDark ? 0.08 : 0.15 }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-16"
        >
          <span className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            — Value I Bring —
          </span>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Why <span className="gradient-text">Hire Me?</span>
          </h2>
          <p className={`section-subtitle mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Not just code — I deliver results, reliability, and growth
          </p>
        </motion.div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group glass rounded-2xl p-6 relative overflow-hidden transition-all duration-300 ${
                isDark ? '' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              {/* Hover glow bg */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${reason.gradient} rounded-2xl`}
                style={{ opacity: 0.04 }} />

              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${reason.gradient} opacity-[0.06] -translate-y-8 translate-x-8`} />

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                <reason.icon className="text-white" size={22} />
              </div>

              {/* Stat badge */}
              <div className={`absolute top-5 right-5 px-3 py-1 rounded-xl glass text-xs font-mono font-bold ${isDark ? 'text-primary-300' : 'text-primary-600'}`}>
                {reason.stat}
                <span className={`block text-center text-[10px] font-normal ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{reason.statLabel}</span>
              </div>

              <h3 className={`text-lg font-bold font-display mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>{reason.title}</h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{reason.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className={`relative rounded-2xl overflow-hidden p-8 ${isDark ? 'glass' : 'bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100'}`}
        >
          {/* Gradient bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <HiSparkles className="text-primary-400" size={20} />
                <span className={`font-bold font-display text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>Ready to make an impact</span>
              </div>
              <p className={`text-sm max-w-md ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                I bring 2+ years of real-world development experience, a collaborative mindset, and the drive to build products users love.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-6">
              {testimonialStats.map(({ value, label, icon }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl mb-1">{icon}</div>
                  <div className={`text-2xl font-bold font-display gradient-text`}>{value}</div>
                  <div className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
