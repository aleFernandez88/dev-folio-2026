import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight, Youtube, Instagram } from 'lucide-react'

const projects = [
  {
    title: 'Sur Campers',
    category: 'Landing Page',
    desc: 'Landing de alta conversión para empresa de camping y motorhomes uruguaya. Catálogo de unidades, galería y diseño orientado al lifestyle de viaje en ruta.',
    tags: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    accent: '#22D3EE',
    year: '2025',
    number: '01',
    image: '/alejandro-portfolio/img/surcampers.jpg',
    github: 'https://github.com/aleFernandez88/surcampers-landing',
    live: 'https://alefernandez88.github.io/surcampers-landing/',
  },
  {
    title: 'Orion Travel',
    category: 'Contenido Digital',
    desc: 'Identidad visual y estrategia de contenido para agencia de viajes. Feed de Instagram con piezas gráficas de estética profesional y copy orientado a conversión.',
    tags: ['Canva', 'Instagram', 'Branding', 'Copy'],
    accent: '#EC4899',
    year: '2024',
    number: '02',
    image: '/alejandro-portfolio/img/oriontravel.jpg',
    github: null,
    live: 'https://www.instagram.com/oriontravel.agencia/',
    linkIcon: Instagram,
  },
  {
    title: 'Pelea Por Ti',
    category: 'YouTube',
    desc: 'Canal de emprendimiento y motivación con contenido vertical editado. Producción y edición de shorts optimizados para retención y alcance orgánico.',
    tags: ['Video', 'Shorts', 'Edición', 'YouTube'],
    accent: '#F59E0B',
    year: '2023',
    number: '03',
    image: '/alejandro-portfolio/img/peleaporti.jpg',
    github: null,
    live: 'https://www.youtube.com/@PeleaPorTi',
    linkIcon: Youtube,
  },
  {
    title: 'CoderHouse',
    category: 'Docente',
    desc: 'Instructor de E-commerce, Desarrollo Web y Productos Digitales con IA. +100 alumnos formados con mentoría personalizada, proyectos reales y alta tasa de aprobación.',
    tags: ['E-commerce', 'Web Dev', 'IA', 'Mentoría'],
    accent: '#6366F1',
    year: '2023 — hoy',
    number: '04',
    image: '/alejandro-portfolio/img/coderhouse.jpg',
    github: null,
    live: null,
  },
]

function ProjectVisual({ accent, image, title }) {
  return (
    <div className="w-full h-full relative overflow-hidden">
      <img
        src={image}
        alt={title}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(to top, rgba(10,12,24,0.6) 0%, transparent 60%)` }}
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(135deg, ${accent}18, transparent)` }}
      />
    </div>
  )
}

function ProjectCard({ project, index, inView }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setTilt({ x: ((y - rect.height/2) / (rect.height/2)) * 5, y: ((x - rect.width/2) / (rect.width/2)) * -5 })
    setSpotlight({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
  }

  const LinkIcon = project.linkIcon || ExternalLink

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-4px)`
          : 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)',
        transition: hovered ? 'transform 0.12s ease' : 'transform 0.5s ease',
        background: `linear-gradient(145deg, rgba(17,24,39,0.8), rgba(10,12,24,0.9))`,
        border: hovered ? `1px solid ${project.accent}40` : '1px solid rgba(255,255,255,0.06)',
        willChange: 'transform',
      }}
      className="rounded-2xl overflow-hidden cursor-none group relative"
    >
      {/* Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none z-10 rounded-2xl transition-opacity duration-300"
        style={{
          background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, ${project.accent}18, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Top accent border */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${project.accent}80 50%, transparent 100%)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Visual area */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <ProjectVisual accent={project.accent} image={project.image} title={project.title} />

        <div className="absolute top-3 right-3 text-[0.6rem] font-mono text-ghost/50">
          {project.year}
        </div>

        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: `${project.accent}12`, backdropFilter: 'blur(2px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {project.live && (
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: `${project.accent}30`,
                border: `1px solid ${project.accent}60`,
              }}
            >
              <ArrowUpRight size={18} style={{ color: project.accent }} />
            </div>
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display font-bold text-snow text-base">{project.title}</h3>
            <span
              className="text-[0.6rem] font-mono px-2 py-0.5 rounded-full"
              style={{
                color: project.accent,
                background: `${project.accent}18`,
                border: `1px solid ${project.accent}35`,
              }}
            >
              {project.category}
            </span>
          </div>
          <div className="flex gap-1.5 ml-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver ${project.title} en GitHub`}
                className="w-7 h-7 rounded-lg border border-white/8 flex items-center justify-center hover:border-white/20 transition-colors"
              >
                <Github size={11} className="text-ghost" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver ${project.title}`}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                style={{ background: `${project.accent}18`, border: `1px solid ${project.accent}35` }}
              >
                <LinkIcon size={11} style={{ color: project.accent }} />
              </a>
            )}
          </div>
        </div>

        <p className="text-ghost/70 text-xs leading-relaxed mb-3">{project.desc}</p>

        <div className="flex flex-wrap gap-1">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-[0.6rem] font-mono px-1.5 py-0.5 rounded"
              style={{
                color: project.accent,
                background: `${project.accent}10`,
                border: `1px solid ${project.accent}20`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #080B14 0%, #0a0d1a 60%, #080B14 100%)' }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
        <span
          className="font-display font-black"
          style={{
            fontSize: 'clamp(3rem, 22vw, 22rem)',
            WebkitTextStroke: '1px rgba(99,102,241,0.04)',
            color: 'transparent',
            letterSpacing: '-0.05em',
          }}
        >
          WORK
        </span>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-500/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-5"
        >
          <span className="section-label">04 — Proyectos</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="mb-14 overflow-hidden">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-end gap-4"
          >
            <h2
              className="font-display font-black leading-none"
              style={{
                fontSize: 'clamp(2.8rem, 8vw, 6rem)',
                WebkitTextStroke: '1.5px rgba(248,250,252,0.15)',
                color: 'transparent',
                letterSpacing: '-0.03em',
              }}
            >
              TRABAJOS
            </h2>
            <h2
              className="font-display font-black gradient-text leading-none"
              style={{
                fontSize: 'clamp(2.8rem, 8vw, 6rem)',
                letterSpacing: '-0.03em',
              }}
            >
              DESTACADOS
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 }}
            className="text-ghost/60 mt-3 text-sm max-w-lg"
          >
            Proyectos reales — web, contenido y educación digital.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
