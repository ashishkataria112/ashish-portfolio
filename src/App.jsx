import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import About             from './components/About'
import Skills            from './components/Skills'
import Experience        from './components/Experience'
import Projects          from './components/Projects'
import WhyHireMe         from './components/WhyHireMe'
import Contact           from './components/Contact'
import Footer            from './components/Footer'
import ScrollToTop       from './components/ScrollToTop'
import ParticleBackground from './components/ParticleBackground'

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: '#0a0a0f' }}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6"
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl font-bold font-display shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
        >
          A
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-slate-300 text-lg font-display font-semibold">Ashish Kumar</p>
          <p className="text-slate-500 text-sm">Full-Stack Developer</p>
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
              className="w-2 h-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark'
    }
    return 'dark'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
      document.body.style.backgroundColor = '#0a0a0f'
      document.body.style.color = '#e2e8f0'
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
      document.body.style.backgroundColor = '#f8fafc'
      document.body.style.color = '#1e293b'
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {!loading && (
        <>
          <ParticleBackground theme={theme} />
          <div className="noise-overlay" />

          <div className="relative z-10">
            <Navbar theme={theme} toggleTheme={toggleTheme} />

            <main>
              <Hero       theme={theme} />
              <About      theme={theme} />
              <Skills     theme={theme} />
              <Experience theme={theme} />
              <Projects   theme={theme} />
              <WhyHireMe  theme={theme} />
              <Contact    theme={theme} />
            </main>

            <Footer theme={theme} />
          </div>

          <ScrollToTop />
        </>
      )}
    </>
  )
}
