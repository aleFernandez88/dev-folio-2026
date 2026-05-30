import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Users, Star, BookOpen, Cpu, ShoppingBag } from 'lucide-react'

const courses = [
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    platform: 'CoderHouse',
    desc: 'Creación y gestión de tiendas online desde cero. Shopify, marketing digital, métricas y estrategia de ventas online.',
    students: '40+',
    rating: '4.9',
    accent: '#22D3EE',
  },
  {
    icon: Cpu,
    title: 'Productos Digitales con IA',
    platform: 'CoderHouse',
    desc: 'Cómo crear y monetizar productos digitales usando herramientas de IA: cursos, templates, SaaS y contenido automatizado.',
    students: '35+',
    rating: '5.0',
    accent: '#F59E0B',
  },
  {
    icon: BookOpen,
    title: 'Desarrollo Web',
    platform: 'CoderHouse',
    desc: 'HTML, CSS, JavaScript y bases de React. Proyectos reales, buenas prácticas y lanzamiento de portfolio profesional.',
    students: '30+',
    rating: '4.8',
    accent: '#6366F1',
  },
]

export default function Teaching() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="teaching" ref={ref} className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      {/* Decorative */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-indigo-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-5"
        >
          <span className="section-label">05 — Docencia</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-snow mb-5">
              Compartir<br />
              <span className="gradient-text">el conocimiento.</span>
            </h2>
            <p className="text-ghost text-[0.95rem] leading-relaxed mb-6">
              Además de construir productos digitales, disfruto enseñar y guiar a otros en su camino de aprendizaje.
              Como instructor en CoderHouse, formé a más de 100 estudiantes en áreas que van desde el e-commerce hasta el desarrollo con IA.
            </p>
            <p className="text-ghost text-[0.95rem] leading-relaxed">
              Mi enfoque pedagógico prioriza la práctica real, los proyectos tangibles y el pensamiento crítico aplicado al mundo digital.
            </p>

            <div className="flex gap-8 mt-8 pt-8 border-t border-white/5">
              {[
                { icon: Users, value: '100+', label: 'Estudiantes formados' },
                { icon: GraduationCap, value: '3', label: 'Cursos activos' },
                { icon: Star, value: '4.9', label: 'Rating promedio' },
              ].map(stat => (
                <div key={stat.label} className="flex flex-col">
                  <div className="flex items-center gap-2 mb-0.5">
                    <stat.icon size={14} className="text-indigo-400" />
                    <span className="font-display font-bold text-xl text-snow">{stat.value}</span>
                  </div>
                  <span className="text-ghost text-xs">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-3xl p-8 text-center relative overflow-hidden w-full max-w-xs"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/8 to-transparent" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center mx-auto mb-5">
                  <GraduationCap size={28} className="text-indigo-400" />
                </div>
                <div className="font-display font-bold text-5xl text-snow mb-1">100<span className="text-indigo-400">+</span></div>
                <div className="text-ghost text-sm mb-6">Estudiantes formados</div>
                <div className="space-y-2">
                  {['E-commerce', 'Web Dev', 'IA Aplicada'].map((c, i) => (
                    <div key={c} className="flex items-center gap-3 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      <span className="text-soft">{c}</span>
                      <div className="flex-1 h-px bg-white/5" />
                      <span className="text-ghost text-xs font-mono">CoderHouse</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Course cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="glass-card rounded-2xl p-6 spotlight-card group hover:border-white/10 transition-all duration-300"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${course.accent}15`, border: `1px solid ${course.accent}30` }}
              >
                <course.icon size={18} style={{ color: course.accent }} />
              </div>

              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display font-semibold text-snow text-base">{course.title}</h3>
              </div>
              <span
                className="text-xs font-mono mb-3 block"
                style={{ color: course.accent }}
              >
                {course.platform}
              </span>

              <p className="text-ghost text-sm leading-relaxed mb-4">{course.desc}</p>

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-ghost">
                  <Users size={11} />
                  <span>{course.students} alumnos</span>
                </div>
                <div className="flex items-center gap-1" style={{ color: course.accent }}>
                  <Star size={11} fill="currentColor" />
                  <span className="font-mono font-medium">{course.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
