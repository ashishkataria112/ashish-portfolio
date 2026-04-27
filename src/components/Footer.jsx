import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi'

const navLinks = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact']
const socials = [
  { icon: FiGithub,   href: 'https://github.com/',  label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: FiMail,     href: 'mailto:ashishkataria112@gmail.com', label: 'Email' },
]

export default function Footer({ theme }) {
  const isDark = theme === 'dark'
  const year = new Date().getFullYear()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const scrollTo = id => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className={`relative pt-16 pb-8 ${isDark ? 'bg-dark-800 border-t border-white/5' : 'bg-white border-t border-slate-100'}`}>
      <div className={`orb w-64 h-64 -top-10 left-1/4 ${isDark ? 'bg-indigo-600' : 'bg-indigo-200'}`} style={{ opacity: isDark ? 0.04 : 0.08 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                A
              </div>
              <span className={`text-xl font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Ashish<span className="gradient-text">.</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Full-Stack Developer crafting scalable web applications with Laravel, React.js, and Node.js.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-9 h-9 rounded-xl glass flex items-center justify-center transition-colors ${
                    isDark ? 'text-slate-400 hover:text-primary-400' : 'text-slate-500 hover:text-primary-600 bg-slate-50'
                  }`}
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className={`font-bold text-sm mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}>Navigation</h4>
            <ul className="space-y-2.5">
              {navLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className={`text-sm transition-colors ${isDark ? 'text-slate-400 hover:text-primary-400' : 'text-slate-500 hover:text-primary-600'}`}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`font-bold text-sm mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}>Contact</h4>
            <div className="space-y-3">
              {[
                { label: 'Email',    value: 'ashishkataria112@gmail.com', href: 'mailto:ashishkataria112@gmail.com' },
                { label: 'Phone',    value: '+91 9050190172',              href: 'tel:+919050190172' },
                { label: 'Location', value: 'Yamuna Nagar, Haryana',      href: null },
              ].map(({ label, value, href }) => (
                <div key={label}>
                  <p className={`text-xs mb-0.5 ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>{label}</p>
                  {href ? (
                    <a href={href} className={`text-sm transition-colors ${isDark ? 'text-slate-300 hover:text-primary-400' : 'text-slate-600 hover:text-primary-600'}`}>
                      {value}
                    </a>
                  ) : (
                    <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
          <p className={`text-sm flex items-center gap-1.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            © {year} Ashish Kumar · Made with
            <FiHeart className="text-rose-500" size={13} />
            using React & Tailwind CSS
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 btn-outline text-xs py-2 px-4"
            aria-label="Scroll to top"
          >
            <FiArrowUp size={14} />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
