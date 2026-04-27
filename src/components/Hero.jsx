import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

const socials = [
  { icon: FiGithub,   href: 'https://github.com/',   label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/',  label: 'LinkedIn' },
  { icon: FiMail,     href: 'mailto:ashishkataria112@gmail.com', label: 'Email' },
]

export default function Hero({ theme }) {
  const isDark = theme === 'dark'

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center overflow-hidden ${isDark ? 'animated-bg' : 'bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50'}`}
    >
      {/* Background orbs */}
      <div className={`orb w-96 h-96 top-20 -left-20 ${isDark ? 'bg-indigo-600' : 'bg-indigo-300'}`} style={{ opacity: isDark ? 0.12 : 0.25 }} />
      <div className={`orb w-80 h-80 bottom-20 right-10 ${isDark ? 'bg-purple-600' : 'bg-purple-300'}`} style={{ opacity: isDark ? 0.10 : 0.2, animationDelay: '3s' }} />
      <div className={`orb w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${isDark ? 'bg-blue-600' : 'bg-blue-300'}`} style={{ opacity: isDark ? 0.06 : 0.12, animationDelay: '6s' }} />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle, ${isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.08)'} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen lg:min-h-0 py-24 lg:py-0">

          {/* ── Left Column ── */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} className="flex items-center gap-2 w-fit">
              <span className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass ${isDark ? 'text-primary-300' : 'text-primary-700 bg-primary-50 border-primary-200'}`}>
                <HiSparkles className="text-primary-400" />
                Available for work
                <span className="glow-dot" />
              </span>
            </motion.div>

            {/* Name */}
            <motion.div {...fadeUp(0.2)}>
              <h1 className={`text-5xl sm:text-6xl xl:text-7xl font-bold font-display leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Hi, I'm{' '}
                <span className="gradient-text text-shadow-glow">Ashish</span>
                <br />
                <span className={isDark ? 'text-white' : 'text-slate-900'}>Kumar</span>
              </h1>
            </motion.div>

            {/* Typing animation */}
            <motion.div {...fadeUp(0.3)} className="flex items-center gap-3">
              <span className={`w-3 h-3 rounded-full flex-shrink-0 animate-pulse`} style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
              <p className={`text-xl sm:text-2xl font-mono font-semibold ${isDark ? 'text-primary-300' : 'text-primary-600'}`}>
                <TypeAnimation
                  sequence={[
                    'Full-Stack Developer', 2000,
                    'Laravel Developer',    2000,
                    'MERN Stack Developer', 2000,
                    'React.js Developer',   2000,
                    'Node.js Developer',    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              {...fadeUp(0.4)}
              className={`text-base sm:text-lg leading-relaxed max-w-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
            >
              Results-driven Full-Stack Developer with{' '}
              <span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>2+ years of experience</span>{' '}
              building scalable web applications using Laravel, React.js, Node.js, and MySQL.
              Passionate about clean code and seamless user experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleScroll('contact')}
                className="btn-primary flex items-center gap-2"
              >
                <FiMail size={16} />
                Hire Me
              </motion.button>

              <motion.a
                href="/Ashish_Kumar_Resume.pdf"
                download
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline flex items-center gap-2"
              >
                <FiDownload size={16} />
                Download Resume
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleScroll('projects')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                View Projects
                <FiArrowRight size={16} />
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.6)} className="flex items-center gap-4 pt-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl glass flex items-center justify-center transition-colors ${
                    isDark ? 'text-slate-400 hover:text-primary-400' : 'text-slate-500 hover:text-primary-600'
                  }`}
                  aria-label={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
              <span className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Let's connect</span>
            </motion.div>
          </div>

          {/* ── Right Column – Profile Image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'transparent',
                  border: '2px dashed rgba(99,102,241,0.3)',
                  transform: 'scale(1.18)',
                }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'transparent',
                  border: '2px dashed rgba(139,92,246,0.2)',
                  transform: 'scale(1.35)',
                }}
              />

              {/* Blob background */}
              <div
                className="absolute -inset-8 rounded-full opacity-25 animate-blob"
                style={{ background: 'radial-gradient(circle, #6366f1 0%, #8b5cf6 50%, transparent 80%)' }}
              />

              {/* Profile image wrapper */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10"
              >
                <div
                  className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden profile-glow"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    padding: '4px',
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img
                      src="/images/profile.jpg"
                      alt="Ashish Kumar – Full-Stack Developer"
                      className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500"
                      onError={e => {
                        e.target.style.display = 'none'
                        e.target.parentElement.innerHTML = `
                          <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#1e1e42,#141428);color:#a5bbfc;">
                            <div style="font-size:5rem;font-weight:700;font-family:Space Grotesk,sans-serif;line-height:1;">AK</div>
                            <div style="font-size:0.875rem;margin-top:0.5rem;opacity:0.7;">Full-Stack Dev</div>
                          </div>`
                      }}
                    />
                  </div>
                </div>

                {/* Floating skill badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className={`absolute -left-8 top-8 glass px-3 py-2 rounded-xl flex items-center gap-2 shadow-xl ${isDark ? '' : 'bg-white/90'}`}
                >
                  <span className="text-xl">⚡</span>
                  <div>
                    <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Laravel</p>
                    <p className="text-xs text-primary-400">Backend Expert</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                  className={`absolute -right-8 top-16 glass px-3 py-2 rounded-xl flex items-center gap-2 shadow-xl ${isDark ? '' : 'bg-white/90'}`}
                >
                  <span className="text-xl">⚛️</span>
                  <div>
                    <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>React.js</p>
                    <p className="text-xs text-primary-400">UI Developer</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
                  className={`absolute -left-6 bottom-12 glass px-3 py-2 rounded-xl flex items-center gap-2 shadow-xl ${isDark ? '' : 'bg-white/90'}`}
                >
                  <span className="text-xl">🟢</span>
                  <div>
                    <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Node.js</p>
                    <p className="text-xs text-primary-400">API Dev</p>
                  </div>
                </motion.div>

                {/* Experience badge */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -right-6 bottom-10 w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-xl text-white font-bold"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                >
                  <span className="text-lg leading-none">2+</span>
                  <span className="text-xs leading-none opacity-80">Yrs</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className={`text-xs tracking-widest uppercase ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-primary-500/40 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-primary-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
