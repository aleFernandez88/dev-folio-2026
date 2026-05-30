import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Briefcase, ExternalLink } from 'lucide-react'

const experiences = [
  {
    role: 'Frontend Developer & Designer',
    company: 'Freelance / Proyectos Propios',
    period: '2022 — Presente',
    desc: 'Desarrollo de sitios web, tiendas e-commerce y landing pages para clientes de Uruguay y la región. Diseño UI, identidad visual y gestión de contenido digital.',
    tags: ['React', 'Shopify', 'Figma', 'TailwindCSS'],
    type: 'work',
  },
  {
    role: 'Docente — E-commerce & Desarrollo Web',
    company: 'CoderHouse',
    period: '2023 — Presente',
    desc: 'Instructor de cursos de e-commerce, programación web y creación de productos digitales con IA. Mentoría personalizada a más de 100 estudiantes.',
    tags: ['Enseñanza', 'E-commerce', 'IA', 'Web Dev'],
    type: 'teaching',
  },
  {
    role: 'Creador de Contenido Digital',
    company: 'Proyectos Propios & Clientes',
    period: '2022 — Presente',
    desc: 'Creación de contenido visual para redes sociales: carruseles, reels, shorts y piezas para Instagram. Dirección de arte y edición de video.',
    tags: ['Instagram', 'Reels', 'Shorts', 'Branding'],
    type: 'content',
  },
  {
    role: 'Identidad Visual & Branding',
    company: 'Clientes directos',
    period: '2021 — Presente',
    desc: 'Diseño de identidades visuales completas para emprendimientos y marcas personales. Logos, paletas tipográficas, manuales de marca y aplicaciones.',
    tags: ['Logomark', 'Brand', 'Typography', 'Guidelines'],
    type: 'design',
  },
]

const typeColors = {
  work: '#6366F1',
  teaching: '#22D3EE',
  content: '#EC4899',
  design: '#A78BFA',
}

function TimelineItem({ exp, index, inView }) {
  const color = typeColors[exp.type]

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-10 pb-10 last:pb-0"
    >
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center"
        style={{ borderColor: color, background: `${color}20` }}
      >
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      </div>

      {/* Content */}
      <div className="glass-card rounded-2xl p-6 group hover:border-white/10 transition-all duration-300 spotlight-card">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-display font-semibold text-snow text-base">{exp.role}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Briefcase size={12} style={{ color }} />
              <span className="text-ghost text-sm">{exp.company}</span>
            </div>
          </div>
          <span
            className="text-xs font-mono px-2.5 py-1 rounded-full border"
            style={{ color, borderColor: `${color}30`, background: `${color}10` }}
          >
            {exp.period}
          </span>
        </div>

        <p className="text-ghost text-sm leading-relaxed mb-4">{exp.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {exp.tags.map(tag => (
            <span key={tag} className="skill-chip text-[0.65rem]">{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function AnimatedLine({ inView }) {
  return (
    <div className="absolute left-2 top-2 bottom-0 w-px overflow-hidden">
      <motion.div
        className="w-full origin-top"
        style={{
          background: 'linear-gradient(180deg, #6366F1, #22D3EE, #A78BFA)',
          height: '100%',
        }}
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      />
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="py-28 bg-surface relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-5"
        >
          <span className="section-label">03 — Experiencia</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="mb-14"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-snow">
            Trayectoria <span className="gradient-text">real.</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl">
          <AnimatedLine inView={inView} />
          {experiences.map((exp, i) => (
            <TimelineItem key={i} exp={exp} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
