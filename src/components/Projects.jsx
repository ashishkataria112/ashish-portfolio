import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'

const projects = [
  {
    id: 1,
    name: 'MedSupply',
    subtitle: 'Medical Equipment Management',
    description: 'Enterprise-grade management system for a US-based medical equipment distributor. Handles the full lifecycle from procurement to delivery with audit trails.',
    longDesc: 'A comprehensive platform covering inventory management, order processing, invoice generation, inspection workflows, internal transfers, delivery tickets, and complete audit management for medical equipment.',
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery', 'PHP', 'REST API'],
    category: 'Enterprise',
    emoji: '🏥',
    gradient: 'from-blue-500 to-cyan-500',
    features: [
      'Inventory & order management',
      'Invoice & delivery ticket generation',
      'Audit management system',
      'Equipment tracking & reporting',
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    name: 'MedSupply Migration',
    subtitle: 'Laravel → MERN Migration',
    description: 'Full architectural migration of the MedSupply legacy Laravel system to a modern React + Node.js stack, dramatically improving speed and maintainability.',
    longDesc: 'Converted backend APIs from Laravel to Node.js/Express, rebuilt the entire frontend in React.js, performed database optimization, and introduced modular architecture patterns.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JavaScript', 'REST API'],
    category: 'Migration',
    emoji: '⚡',
    gradient: 'from-violet-500 to-indigo-500',
    features: [
      'Full backend rewrite in Node.js',
      'React.js frontend from scratch',
      'Database query optimization',
      'Modular architecture',
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    name: 'MyAdmission',
    subtitle: 'Real-Time Student Platform',
    description: 'A real-time student enrollment and chat platform with live WebSocket communication, channel partner management, and visa tracking workflows.',
    longDesc: 'Built real-time chat with Laravel Broadcasting and Pusher WebSockets, channel partner module, complete student enrollment funnel, and visa status tracking.',
    tech: ['Laravel', 'WebSockets', 'Broadcasting', 'MySQL', 'Bootstrap', 'jQuery'],
    category: 'EdTech',
    emoji: '🎓',
    gradient: 'from-emerald-500 to-teal-500',
    features: [
      'Real-time chat with WebSockets',
      'Channel partner module',
      'Student enrollment process',
      'Visa tracking system',
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 4,
    name: 'Gorilla Gamez',
    subtitle: 'Regulated Betting Platform',
    description: 'Full-featured regulated gaming/betting platform with secure user onboarding, identity verification, fraud prevention, and multi-gateway payment processing.',
    longDesc: 'Implemented compliance-based user signup with EVS identity verification, fraud prevention systems, Inovio-powered deposits, AeroPay withdrawals, and secure wallet transactions in a real-time environment.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Inovio API', 'AeroPay', 'JWT', 'REST API'],
    category: 'FinTech',
    emoji: '🎮',
    gradient: 'from-orange-500 to-red-500',
    features: [
      'EVS identity verification',
      'Inovio deposit gateway',
      'AeroPay withdrawals',
      'Fraud prevention system',
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 5,
    name: 'PPC Meta Project',
    subtitle: 'Marketing Campaign Manager',
    description: 'Web platform for managing PPC campaigns and Meta advertising with analytics dashboards and campaign performance tracking.',
    tech: ['React.js', 'Node.js', 'MySQL', 'Meta API', 'REST API'],
    category: 'Marketing',
    emoji: '📊',
    gradient: 'from-pink-500 to-rose-500',
    features: [
      'PPC campaign management',
      'Meta ads integration',
      'Performance analytics',
      'Dashboard reporting',
    ],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
]

const categories = ['All', 'Enterprise', 'Migration', 'EdTech', 'FinTech', 'Marketing']

function ProjectCard({ project, isDark, index, inView }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative w-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div
          className={`glass rounded-2xl overflow-hidden card-hover ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Gradient top bar */}
          <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  {project.emoji}
                </div>
                <div>
                  <h3 className={`font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>{project.name}</h3>
                  <p className="text-xs text-primary-400 font-medium">{project.subtitle}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-lg ${isDark ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                {project.category}
              </span>
            </div>

            {/* Description */}
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tech.map(t => (
                <span key={t} className="tech-badge">{t}</span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 btn-primary text-xs py-2 px-4"
                onClick={e => e.stopPropagation()}
              >
                <FiExternalLink size={13} /> Live Demo
              </motion.a>
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 btn-outline text-xs py-2 px-4"
                onClick={e => e.stopPropagation()}
              >
                <FiGithub size={13} /> GitHub
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFlipped(true)}
                className={`ml-auto flex items-center gap-1 text-xs ${isDark ? 'text-slate-500 hover:text-primary-400' : 'text-slate-400 hover:text-primary-500'} transition-colors`}
              >
                Details <FiArrowRight size={12} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 glass rounded-2xl overflow-hidden ${isDark ? '' : 'bg-white border-slate-200 shadow-sm'}`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />
          <div className="p-6 h-full flex flex-col">
            <h3 className={`font-bold font-display text-lg mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Key Features</h3>
            <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              {project.longDesc || project.description}
            </p>
            <ul className="space-y-2 flex-1">
              {project.features.map((f, fi) => (
                <li key={fi} className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full flex items-center justify-center text-white flex-shrink-0 text-xs"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                    ✓
                  </span>
                  <span className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{f}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setFlipped(false)}
              className={`mt-4 text-xs flex items-center gap-1 ${isDark ? 'text-slate-500 hover:text-primary-400' : 'text-slate-400 hover:text-primary-500'} transition-colors`}
            >
              ← Back
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects({ theme }) {
  const isDark = theme === 'dark'
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-24 relative overflow-hidden ${isDark ? 'bg-dark-900' : 'bg-slate-50'}`}
    >
      <div className={`orb w-96 h-96 top-0 -right-20 ${isDark ? 'bg-indigo-600' : 'bg-indigo-200'}`} style={{ opacity: isDark ? 0.06 : 0.12 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          className="text-center mb-12"
        >
          <span className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}>
            — My Work —
          </span>
          <h2 className={`section-title ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className={`section-subtitle mt-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Production-grade applications built with modern technology stacks
          </p>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'text-white shadow-lg'
                    : isDark
                      ? 'glass text-slate-400 hover:text-white'
                      : 'bg-white border border-slate-200 text-slate-500 hover:text-slate-700 shadow-sm'
                }`}
                style={activeCategory === cat ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' } : {}}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                isDark={isDark}
                index={i}
                inView={inView}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className={`text-sm mb-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Want to see more or discuss a project?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary inline-flex items-center gap-2"
          >
            <HiSparkles />
            Let's Build Together
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
