import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SiPhp, SiLaravel, SiNodedotjs, SiExpress, SiReact, SiJavascript,
  SiJquery, SiBootstrap, SiHtml5, SiCss, SiMysql, SiMongodb,
  SiGit, SiPostman,
} from 'react-icons/si'
import { FiZap, FiShield, FiWifi, FiCode } from 'react-icons/fi'

const skillCategories = [
  {
    label: 'Backend',
    color: 'from-indigo-500 to-violet-500',
    glow: 'rgba(99,102,241,0.3)',
    skills: [
      { name: 'PHP',        icon: SiPhp,        level: 88, color: '#7B6FB8' },
      { name: 'Laravel',    icon: SiLaravel,    level: 90, color: '#FF2D20' },
      { name: 'Node.js',    icon: SiNodedotjs,  level: 82, color: '#339933' },
      { name: 'Express.js', icon: SiExpress,    level: 80, color: '#999999' },
      { name: 'REST APIs',  icon: FiZap,        level: 92, color: '#6366f1' },
      { name: 'JWT Auth',   icon: FiShield, level: 85, color: '#d97706' },
      { name: 'Socket.io',  icon: FiWifi,   level: 75, color: '#6366f1' },
    ],
  },
  {
    label: 'Frontend',
    color: 'from-violet-500 to-purple-500',
    glow: 'rgba(139,92,246,0.3)',
    skills: [
      { name: 'React.js',   icon: SiReact,       level: 85, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript,  level: 87, color: '#F7DF1E' },
      { name: 'jQuery',     icon: SiJquery,      level: 82, color: '#0769AD' },
      { name: 'Bootstrap',  icon: SiBootstrap,   level: 88, color: '#7952B3' },
      { name: 'HTML5',      icon: SiHtml5,       level: 92, color: '#E34F26' },
      { name: 'CSS3',       icon: SiCss,        level: 88, color: '#1572B6' },
    ],
  },
  {
    label: 'Database',
    color: 'from-purple-500 to-pink-500',
    glow: 'rgba(168,85,247,0.3)',
    skills: [
      { name: 'MySQL',    icon: SiMysql,   level: 88, color: '#4479A1' },
      { name: 'MongoDB',  icon: SiMongodb, level: 78, color: '#47A248' },
    ],
  },
  {
    label: 'Tools',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236,72,153,0.3)',
    skills: [
      { name: 'Git/GitHub',  icon: SiGit,              level: 85, color: '#F05032' },
      { name: 'Postman',     icon: SiPostman,           level: 88, color: '#FF6C37' },
      { name: 'VS Code',     icon: FiCode,  level: 92, color: '#007ACC' },
    ],
  },
]

function SkillBar({ skill, inView, delay, isDark }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <skill.icon style={{ color: skill.color }} size={16} />
          <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{skill.name}</span>
        </div>
        <span className="text-xs font-mono text-primary-400">{skill.level}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, #6366f1, ${skill.color})` }}
        />
      </div>
    </motion.div>
  )
}

function SkillCard({ skill, isDark, delay, inView }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -6, scale: 1.05 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`glass rounded-xl p-4 flex flex-col items-center gap-2 cursor-default transition-all duration-300 ${
        isDark ? '' : 'bg-white border-slate-200'
      } ${hovered ? 'border-primary-500/40' : ''}`}
      style={hovered ? { boxShadow: `0 8px 30px ${skill.color}33` } : {}}
    >
      <skill.icon style={{ color: skill.color }} size={28} />
      <span className={`text-xs font-medium text-center ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{skill.name}</span>
      <div className={`text-xs font-mono ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{skill.level}%</div>
    </motion.div>
  )
}

export default function Skills({ theme }) {
  const isDark = theme === 'dark'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [view, setView] = useState('bars')

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-dark-900' : 'bg-slate-50'}`}
    >
      <div className={`orb w-80 h-80 top-10 -right-20 ${isDark ? 'bg-indigo-600' : 'bg-indigo-200'}`} style={{ opacity: isDark ? 0.07 : 0.15 }} />
      <div className={`orb w-60 h-60 bottom-10 -left-10 ${isDark ? 'bg-purple-600' : 'bg-purple-200'}`} style={{ opacity: isDark ? 0.07 : 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-12"
        >
          <span className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            — What I Know —
          </span>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className={`section-subtitle mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            A comprehensive set of tools and technologies I work with daily
          </p>

          {/* View toggle */}
          <div className={`inline-flex gap-1 p-1 rounded-xl mt-6 ${isDark ? 'glass' : 'bg-white border border-slate-200 shadow-sm'}`}>
            {['bars', 'cards'].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  view === v
                    ? 'text-white shadow-lg'
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-700'
                }`}
                style={view === v ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' } : {}}
              >
                {v === 'bars' ? 'Progress View' : 'Card View'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Bar view */}
        {view === 'bars' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
                className={`glass rounded-2xl p-6 ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`h-1 w-8 rounded-full bg-gradient-to-r ${cat.color}`} />
                  <h3 className={`font-bold font-display ${isDark ? 'text-white' : 'text-slate-800'}`}>{cat.label}</h3>
                </div>
                <div className="flex flex-col gap-4">
                  {cat.skills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      inView={inView}
                      delay={ci * 0.1 + si * 0.07}
                      isDark={isDark}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Card view */}
        {view === 'cards' && (
          <div className="space-y-10">
            {skillCategories.map((cat, ci) => (
              <div key={cat.label}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: ci * 0.08 }}
                  className="flex items-center gap-3 mb-5"
                >
                  <div className={`h-1 w-8 rounded-full bg-gradient-to-r ${cat.color}`} />
                  <h3 className={`font-bold font-display text-lg ${isDark ? 'text-white' : 'text-slate-800'}`}>{cat.label}</h3>
                </motion.div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3">
                  {cat.skills.map((skill, si) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      isDark={isDark}
                      delay={ci * 0.1 + si * 0.06}
                      inView={inView}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
