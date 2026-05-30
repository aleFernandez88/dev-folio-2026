import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { MapPin, Coffee, Zap, Code2 } from 'lucide-react'

const traits = [
  { icon: Code2, label: 'Clean Code', desc: 'Código legible, escalable y bien estructurado' },
  { icon: Zap, label: 'Fast Delivery', desc: 'Proyectos entregados con velocidad y calidad' },
  { icon: Coffee, label: 'Full Dedication', desc: 'Compromiso total con cada proyecto' },
  { icon: MapPin, label: 'El Pinar, UY', desc: 'Disponible remoto y presencial en UY' },
]

function BigWordBg({ word, color = 'rgba(99,102,241,0.04)' }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
      <span
        className="font-display font-black leading-none"
        style={{
          fontSize: 'clamp(3rem, 20vw, 20rem)',
          WebkitTextStroke: `1px ${color}`,
          color: 'transparent',
          letterSpacing: '-0.04em',
          userSelect: 'none',
        }}
      >
        {word}
      </span>
    </div>
  )
}

function HighlightText({ children, delay = 0, inView }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10 font-semibold text-snow">{children}</span>
      <motion.span
        className="absolute inset-0 -mx-1 rounded"
        style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.3), rgba(34,211,238,0.15))' }}
        initial={{ scaleX: 0, originX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      />
    </span>
  )
}

const LEVELS = { avanzado: 3, intermedio: 2, basico: 1 }
const LEVEL_LABELS = { avanzado: 'Avanzado', intermedio: 'Intermedio', basico: 'Básico' }

function SkillDots({ label, level, color, delay, inView }) {
  const filled = LEVELS[level]
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
      <span className="text-soft text-xs font-mono">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-[0.6rem] font-mono" style={{ color: `${color}90` }}>
          {LEVEL_LABELS[level]}
        </span>
        <div className="flex gap-1.5">
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background: i <= filled ? color : 'transparent',
                border: `1.5px solid ${i <= filled ? color : 'rgba(255,255,255,0.1)'}`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: delay + i * 0.06, type: 'spring', stiffness: 300 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const skills = [
    { label: 'Programador Web',     level: 'avanzado',   color: '#6366F1' },
    { label: 'E-commerce',         level: 'avanzado',   color: '#A78BFA' },
    { label: 'UI Design / Figma',  level: 'avanzado',   color: '#22D3EE' },
    { label: 'Branding',           level: 'intermedio',  color: '#F59E0B' },
    { label: 'Contenido Digital',  level: 'intermedio',  color: '#EC4899' },
    { label: 'IA Aplicada',        level: 'intermedio',  color: '#34D399' },
  ]

  return (
    <section id="about" ref={ref} className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0a0d18 0%, #0D1117 40%, #0f0d1a 100%)' }}
    >
      <BigWordBg word="ABOUT" color="rgba(99,102,241,0.05)" />

      {/* Parallax abstract shape */}
      <motion.div
        style={{ y: bgY }}
        className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
      >
        <svg viewBox="0 0 600 800" className="w-full h-full opacity-20" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="shapeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          <circle cx="400" cy="200" r="250" fill="none" stroke="url(#shapeGrad)" strokeWidth="1"/>
          <circle cx="400" cy="200" r="180" fill="none" stroke="rgba(99,102,241,0.15)" strokeWidth="0.5"/>
          <circle cx="400" cy="200" r="100" fill="rgba(99,102,241,0.03)"/>
          <line x1="200" y1="0" x2="600" y2="600" stroke="rgba(34,211,238,0.1)" strokeWidth="0.5"/>
          <line x1="150" y1="0" x2="550" y2="800" stroke="rgba(99,102,241,0.08)" strokeWidth="0.5"/>
        </svg>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-16"
        >
          <span className="section-label">01 — Sobre mí</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* LEFT — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Big editorial heading */}
            <div className="mb-8">
              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2
                  className="font-display font-black leading-[0.9] mb-2"
                  style={{
                    fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                    WebkitTextStroke: '1.5px rgba(248,250,252,0.15)',
                    color: 'transparent',
                    letterSpacing: '-0.03em',
                  }}
                >
                  HÍBRIDO
                </h2>
              </motion.div>
              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2
                  className="font-display font-black gradient-text leading-[0.9]"
                  style={{
                    fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
                    letterSpacing: '-0.03em',
                  }}
                >
                  TÉCNICO + VISUAL
                </h2>
              </motion.div>
            </div>

            <div className="space-y-4 text-ghost/80 text-[0.92rem] leading-relaxed font-body">
              <p>
                Soy{' '}
                <HighlightText delay={0.3} inView={inView}>Frontend Developer</HighlightText>
                {' '}y{' '}
                <HighlightText delay={0.4} inView={inView}>diseñador web</HighlightText>
                {' '}con foco en construir productos digitales completos — desde la identidad visual hasta el deploy.
              </p>
              <p>
                Me especializo en{' '}
                <HighlightText delay={0.5} inView={inView}>e-commerce</HighlightText>,{' '}
                <HighlightText delay={0.6} inView={inView}>branding</HighlightText>
                {' '}y creación de contenido para redes. Integro{' '}
                <HighlightText delay={0.7} inView={inView}>IA aplicada</HighlightText>
                {' '}a flujos creativos y de desarrollo.
              </p>
              <p className="text-ghost/50 text-xs">
                Como docente en CoderHouse formé a más de 100 estudiantes en e-commerce, desarrollo web y productos digitales con IA.
              </p>
            </div>

            {/* Trait cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {traits.map((trait, i) => (
                <motion.div
                  key={trait.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="glass-card rounded-xl p-4 group hover:border-indigo-500/20 transition-all duration-300"
                >
                  <trait.icon size={15} className="text-indigo-400 mb-2" />
                  <div className="font-display font-semibold text-snow text-xs mb-0.5">{trait.label}</div>
                  <div className="text-ghost text-[0.65rem] leading-relaxed">{trait.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Skills section with editorial number */}
            <div className="relative glass-card rounded-3xl p-8 overflow-hidden">
              <div
                className="absolute -top-4 -right-2 font-display font-black text-[8rem] leading-none pointer-events-none select-none"
                style={{
                  WebkitTextStroke: '1px rgba(99,102,241,0.08)',
                  color: 'transparent',
                  letterSpacing: '-0.05em',
                }}
              >
                01
              </div>

              <h3 className="font-display font-bold text-snow text-lg mb-6 relative z-10">Stack & Skills</h3>

              <div className="relative z-10">
                {skills.map((skill, i) => (
                  <SkillDots
                    key={skill.label}
                    {...skill}
                    delay={0.4 + i * 0.08}
                    inView={inView}
                  />
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
