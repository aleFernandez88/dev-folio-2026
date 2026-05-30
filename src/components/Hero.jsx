import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'

const ROLES = [
  'Frontend Developer',
  'UI/UX Designer',
  'Brand Creator',
  'Docente Digital',
  'Content Strategist',
]

// Typewriter
function Typewriter() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = ROLES[roleIdx]
    let timeout
    if (!deleting && text.length < full.length) {
      timeout = setTimeout(() => setText(full.slice(0, text.length + 1)), 75)
    } else if (!deleting && text.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(full.slice(0, text.length - 1)), 35)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setRoleIdx((i) => (i + 1) % ROLES.length)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, roleIdx])

  return (
    <span>
      {text}
      <span className="typewriter-cursor" />
    </span>
  )
}

// Text that follows mouse subtly
function MouseFollowText() {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 40, damping: 20 })
  const springY = useSpring(y, { stiffness: 40, damping: 20 })

  useEffect(() => {
    const onMove = (e) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      x.set((e.clientX - cx) * 0.015)
      y.set((e.clientY - cy) * 0.015)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
    >
      {/* Giant background word — outline style */}
      <span
        className="font-display font-black text-[clamp(3rem,18vw,18rem)] leading-none tracking-tighter select-none pointer-events-none"
        style={{
          WebkitTextStroke: '1px rgba(99,102,241,0.12)',
          color: 'transparent',
          userSelect: 'none',
        }}
      >
        CREATE
      </span>
    </motion.div>
  )
}

// Floating marquee ticker
function Ticker() {
  const items = [
    'Frontend Dev', '✦', 'UI Design', '✦', 'E-commerce', '✦',
    'Branding', '✦', 'Content', '✦', 'IA Tools', '✦',
    'Frontend Dev', '✦', 'UI Design', '✦', 'E-commerce', '✦',
    'Branding', '✦', 'Content', '✦', 'IA Tools', '✦',
  ]
  return (
    <div className="overflow-hidden w-full py-3 border-y border-white/5 bg-white/[0.02]">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className={`text-xs font-mono tracking-widest uppercase ${
              item === '✦' ? 'text-indigo-500' : 'text-ghost/60'
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

// Abstract SVG background texture
function HeroBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(99,102,241,0.13) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 20% 70%, rgba(34,211,238,0.07) 0%, transparent 55%),
            radial-gradient(ellipse 50% 50% at 50% 10%, rgba(167,139,250,0.08) 0%, transparent 50%),
            linear-gradient(160deg, #0a0d18 0%, #080B14 50%, #0c0e1a 100%)
          `,
        }}
      />

      {/* Abstract SVG shapes */}
      <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="lineGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="transparent" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {/* Diagonal lines */}
        <line x1="0" y1="200" x2="400" y2="0" stroke="url(#lineGrad1)" strokeWidth="0.5"/>
        <line x1="0" y1="400" x2="600" y2="0" stroke="url(#lineGrad1)" strokeWidth="0.5"/>
        <line x1="0" y1="600" x2="800" y2="0" stroke="url(#lineGrad1)" strokeWidth="0.3"/>
        <line x1="1200" y1="200" x2="800" y2="800" stroke="url(#lineGrad2)" strokeWidth="0.5"/>
        <line x1="1200" y1="400" x2="600" y2="800" stroke="url(#lineGrad2)" strokeWidth="0.5"/>
        {/* Circles */}
        <circle cx="950" cy="150" r="180" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1"/>
        <circle cx="950" cy="150" r="120" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="0.5"/>
        <circle cx="200" cy="650" r="140" fill="none" stroke="rgba(34,211,238,0.07)" strokeWidth="1"/>
        {/* Grid dots */}
        {Array.from({ length: 8 }, (_, row) =>
          Array.from({ length: 12 }, (_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 100 + 50}
              cy={row * 100 + 50}
              r="1"
              fill="rgba(99,102,241,0.15)"
            />
          ))
        )}
      </svg>
    </div>
  )
}

// Avatar — more editorial, less cartoon
function Avatar() {
  return (
    <div className="relative">
      {/* Outer frame — asymmetric */}
      <div
        className="relative w-72 h-80 md:w-80 md:h-96"
        style={{ perspective: '800px' }}
      >
        {/* Avatar photo */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(99,102,241,0.2)' }}
        >
          <img
            src="/alejandro-portfolio/img/hero.jpg"
            alt="Alejandro Fernández"
            className="w-full h-full object-cover object-top"
          />
          {/* Subtle gradient overlay at bottom */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: 'linear-gradient(to top, rgba(8,11,20,0.5) 0%, transparent 50%)',
            }}
          />
          {/* Decorative corner elements */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none">
            <rect x="10" y="10" width="30" height="2" fill="rgba(99,102,241,0.5)"/>
            <rect x="10" y="10" width="2" height="30" fill="rgba(99,102,241,0.5)"/>
            <rect x="calc(100% - 40px)" y="10" width="30" height="2" fill="rgba(34,211,238,0.4)"/>
            <rect x="calc(100% - 12px)" y="10" width="2" height="30" fill="rgba(34,211,238,0.4)"/>
            <rect x="10" y="calc(100% - 40px)" width="2" height="30" fill="rgba(167,139,250,0.4)"/>
            <rect x="10" y="calc(100% - 12px)" width="30" height="2" fill="rgba(167,139,250,0.4)"/>
          </svg>
        </div>

        {/* Floating label — editorial tag */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-4 -left-6 glass-card rounded-xl px-4 py-2.5 border border-indigo-500/25"
          style={{ background: 'rgba(10,12,24,0.9)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-soft">Open to work · UY 🇺🇾</span>
          </div>
        </motion.div>

        {/* Accent tag top right */}
        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -top-4 -right-4 rounded-xl px-3 py-2 border"
          style={{
            background: 'rgba(99,102,241,0.15)',
            borderColor: 'rgba(99,102,241,0.3)',
          }}
        >
          <span className="text-xs font-mono text-indigo-300">El Pinar, UY</span>
        </motion.div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col" id="hero">
      <HeroBg />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <MouseFollowText />

        <div className="max-w-6xl mx-auto px-6 pt-24 pb-8 md:pt-28 md:pb-12 w-full relative z-10">

          {/* BLOQUE 1 — Nombre completo como SVG */}
          <div className="mb-6 md:mb-8">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="section-label">Portfolio 2026</span>
              <div className="h-px w-16 bg-gradient-to-r from-indigo-500/60 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <svg
                viewBox="0 0 820 215"
                width="100%"
                height="auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Alejandro Fernández"
              >
                <defs>
                  <linearGradient id="heroNameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="50%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
                {/* ALEJANDRO — outline */}
                <text
                  x="0" y="100"
                  fontFamily="'Syne', sans-serif"
                  fontWeight="800"
                  fontSize="108"
                  textLength="820"
                  lengthAdjust="spacingAndGlyphs"
                  fill="none"
                  stroke="rgba(248,250,252,0.88)"
                  strokeWidth="1.5"
                >
                  ALEJANDRO
                </text>
                {/* FERNÁNDEZ — gradiente */}
                <text
                  x="0" y="210"
                  fontFamily="'Syne', sans-serif"
                  fontWeight="800"
                  fontSize="108"
                  textLength="820"
                  lengthAdjust="spacingAndGlyphs"
                  fill="url(#heroNameGrad)"
                >
                  FERNÁNDEZ
                </text>
              </svg>
            </motion.div>
          </div>

          {/* BLOQUE 2 — 60/40: textos + imagen */}
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-8 md:gap-10 items-center">

            {/* SUB-BLOQUE izquierdo — rol, bio, botones, stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              {/* Typewriter */}
              <div className="text-lg md:text-xl font-display font-medium text-ghost mb-3 h-8">
                <Typewriter />
              </div>

              {/* Bio */}
              <p className="text-ghost/70 text-sm leading-relaxed mb-5 max-w-md font-body">
                Diseño y desarrollo productos digitales que combinan
                código limpio con identidad visual fuerte.
                E-commerce, branding y contenido desde El Pinar.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-6">
                <a href="#projects" className="btn-primary">
                  <span className="relative z-10">Ver proyectos</span>
                </a>
                <a href="#contact" className="btn-ghost">Contactame</a>
                <a
                  href="/alejandro-portfolio/cv-alejandro-fernandez.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver CV de Alejandro Fernández"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-display font-semibold transition-all duration-300 group"
                  style={{
                    border: '1px solid rgba(99,102,241,0.4)',
                    color: '#A5B4FC',
                    background: 'rgba(99,102,241,0.08)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(99,102,241,0.18)'
                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.7)'
                    e.currentTarget.style.color = '#C7D2FE'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(99,102,241,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'
                    e.currentTarget.style.color = '#A5B4FC'
                  }}
                >
                  <Download size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  Ver CV
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-4 border-t border-white/5">
                {[
                  { value: '3+', label: 'Años' },
                  { value: '20+', label: 'Proyectos' },
                  { value: '100+', label: 'Alumnos' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="font-display font-black text-3xl text-snow leading-none">{stat.value}</div>
                    <div className="text-ghost text-xs mt-1 font-mono">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SUB-BLOQUE derecho — imagen */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="hidden md:flex justify-center md:justify-end"
            >
              <Avatar />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Ticker bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="relative z-10"
      >
        <Ticker />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={14} className="text-ghost/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
