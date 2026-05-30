import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    label: 'Dev',
    tools: [
      { name: 'React',        color: '#61DAFB' },
      { name: 'JavaScript',   color: '#F7DF1E' },
      { name: 'Tailwind CSS', color: '#38BDF8' },
      { name: 'Shopify',      color: '#96BF48' },
      { name: 'GitHub',       color: '#9B8AFB' },
    ],
  },
  {
    label: 'Diseño',
    tools: [
      { name: 'Figma',        color: '#F24E1E' },
      { name: 'Canva',        color: '#00C4CC' },
      { name: 'Photopea',     color: '#1E90FF' },
    ],
  },
  {
    label: 'Video',
    tools: [
      { name: 'DaVinci Resolve', color: '#FF6B35' },
      { name: 'CapCut',          color: '#FE2C55' },
    ],
  },
  {
    label: 'IA',
    tools: [
      { name: 'ChatGPT',         color: '#10A37F' },
      { name: 'Midjourney',      color: '#A78BFA' },
      { name: 'Google AI Studio',color: '#4285F4' },
    ],
  },
]

function ToolChip({ name, color, delay, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl cursor-default transition-all duration-300"
      style={{
        background: `${color}10`,
        border: `1px solid ${color}25`,
        borderLeft: `3px solid ${color}70`,
      }}
      whileHover={{
        background: `${color}20`,
        borderColor: `${color}50`,
        y: -2,
        transition: { duration: 0.15 },
      }}
    >
      <div
        className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300 group-hover:scale-125"
        style={{ background: color, boxShadow: `0 0 6px ${color}60` }}
      />
      <span className="text-xs font-mono text-soft group-hover:text-snow transition-colors duration-200 whitespace-nowrap">
        {name}
      </span>
    </motion.div>
  )
}

export default function Tools() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  let chipIndex = 0

  return (
    <section ref={ref} className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0D1117 0%, #080B14 100%)' }}
    >
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-10"
        >
          <span className="section-label">Herramientas</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="space-y-5">
          {categories.map((cat, catIdx) => {
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="flex items-center gap-4 flex-wrap"
              >
                <span className="text-[0.6rem] font-mono text-ghost/40 uppercase tracking-widest w-12 flex-shrink-0">
                  {cat.label}
                </span>
                <div className="w-px h-4 bg-white/10 flex-shrink-0" />
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((tool) => {
                    const delay = 0.2 + (chipIndex++) * 0.04
                    return (
                      <ToolChip
                        key={tool.name}
                        name={tool.name}
                        color={tool.color}
                        delay={delay}
                        inView={inView}
                      />
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
