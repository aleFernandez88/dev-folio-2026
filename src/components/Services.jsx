import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Monitor, ShoppingBag, Palette, Megaphone, Brain, Video } from 'lucide-react'

const services = [
  {
    icon: Monitor,
    title: 'Desarrollo Web',
    desc: 'Sitios y aplicaciones modernas con React, Vite y TailwindCSS. Foco en performance, accesibilidad y experiencia de usuario.',
    tags: ['React', 'JavaScript', 'CSS'],
    accent: '#6366F1',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    desc: 'Tiendas online optimizadas para conversión. Desde Shopify hasta soluciones custom con integración de pagos y gestión de productos.',
    tags: ['Shopify', 'WooCommerce', 'UX'],
    accent: '#22D3EE',
  },
  {
    icon: Palette,
    title: 'Branding & Identidad',
    desc: 'Creación de identidad visual completa: logos, paletas, tipografías y guidelines que comunican la esencia de tu marca.',
    tags: ['Logo', 'Figma', 'Brand'],
    accent: '#A78BFA',
  },
  {
    icon: Megaphone,
    title: 'Marketing Digital',
    desc: 'Estrategia y ejecución de contenido para redes sociales. Carruseles, reels y posts con diseño profesional y copy efectivo.',
    tags: ['Instagram', 'Reels', 'Copy'],
    accent: '#34D399',
  },
  {
    icon: Brain,
    title: 'IA Aplicada',
    desc: 'Integración de herramientas de IA en flujos creativos y de desarrollo. Prompting, automatización y productos digitales con IA.',
    tags: ['GPT', 'Midjourney', 'Automation'],
    accent: '#F59E0B',
  },
  {
    icon: Video,
    title: 'Contenido Visual',
    desc: 'Producción de contenido audiovisual para plataformas digitales: shorts, reels, thumbnails y piezas para stories.',
    tags: ['Video', 'Shorts', 'Design'],
    accent: '#EC4899',
  },
]

function ServiceCard({ service, index, inView }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    setTilt({
      x: ((y - cy) / cy) * 8,
      y: ((x - cx) / cx) * -8,
    })
    setSpotlight({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hovered
          ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)`
          : 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: 'transform 0.2s ease',
      }}
      className="glass-card rounded-2xl p-6 cursor-none relative overflow-hidden group"
    >
      {/* Spotlight */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(200px circle at ${spotlight.x}% ${spotlight.y}%, ${service.accent}18, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${service.accent}60, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
          style={{
            background: hovered ? `${service.accent}20` : 'rgba(99,102,241,0.08)',
            border: `1px solid ${hovered ? service.accent + '40' : 'transparent'}`,
          }}
        >
          <service.icon
            size={20}
            style={{ color: hovered ? service.accent : '#818CF8' }}
            className="transition-colors duration-300"
          />
        </div>

        <h3 className="font-display font-semibold text-snow text-lg mb-2">{service.title}</h3>
        <p className="text-ghost text-sm leading-relaxed mb-5">{service.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {service.tags.map(tag => (
            <span
              key={tag}
              className="text-[0.65rem] font-mono px-2 py-0.5 rounded border"
              style={{
                color: service.accent,
                borderColor: `${service.accent}30`,
                background: `${service.accent}08`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" ref={ref} className="py-28 bg-ink relative">
      {/* Mesh gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-indigo-500/4 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-cyan-500/4 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-5"
        >
          <span className="section-label">02 — Servicios</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="mb-14"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-snow">
            Lo que <span className="gradient-text">puedo hacer</span>
            <br />por tu proyecto.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
