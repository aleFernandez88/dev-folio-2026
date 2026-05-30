import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Send, Linkedin, Github, ArrowUpRight, CheckCircle2 } from 'lucide-react'

const socials = [
  { icon: Linkedin, label: 'LinkedIn', handle: '/in/alefernandez88', href: 'https://www.linkedin.com/in/alefernandez88', color: '#0077B5' },
  { icon: Github, label: 'GitHub', handle: '/aleFernandez88', href: 'https://github.com/aleFernandez88', color: '#6E40C9' },
  { icon: Mail, label: 'Email', handle: 'alejandro.d.fernandez.88@gmail.com', href: 'mailto:alejandro.d.fernandez.88@gmail.com', color: '#6366F1' },
]

function MeshBackground({ inView }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12), transparent)', top: '10%', left: '10%' }}
        animate={inView ? { x: [0, 30, 0], y: [0, -20, 0] } : {}}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.08), transparent)', top: '40%', right: '15%' }}
        animate={inView ? { x: [0, -25, 0], y: [0, 25, 0] } : {}}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.08), transparent)', bottom: '10%', left: '30%' }}
        animate={inView ? { x: [0, 20, 0], y: [0, 15, 0] } : {}}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
    </div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      const res = await fetch('https://formspree.io/f/mqejjdlv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      })
      if (res.ok) setSubmitted(true)
    } finally {
      setSending(false)
    }
  }

  const inputClass = (field) => `
    w-full bg-transparent border rounded-xl px-4 py-3 text-snow text-sm font-body
    placeholder-ghost/50 outline-none transition-all duration-300
    ${focused === field
      ? 'border-indigo-500/60 shadow-[0_0_0_3px_rgba(99,102,241,0.1)]'
      : 'border-white/8 hover:border-white/15'
    }
  `

  return (
    <section id="contact" ref={ref} className="py-28 bg-ink relative overflow-hidden">
      <MeshBackground inView={inView} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center gap-3 mb-5"
        >
          <span className="section-label">06 — Contacto</span>
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="mb-16 text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-snow mb-4">
            ¿Arrancamos<br />
            <span className="gradient-text">un proyecto juntos?</span>
          </h2>
          <p className="text-ghost text-[0.95rem] leading-relaxed">
            Estoy disponible para proyectos freelance, colaboraciones y posiciones de tiempo completo.
            Escribime y hablemos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center"
              >
                <CheckCircle2 size={48} className="text-emerald-400 mb-4" />
                <h3 className="font-display font-bold text-2xl text-snow mb-2">¡Mensaje enviado!</h3>
                <p className="text-ghost text-sm">Te respondo en las próximas 24hs. 🙌</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-4">
                <div>
                  <label className="block text-soft text-xs font-mono mb-2 ml-1">Nombre</label>
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('name')}
                    required
                  />
                </div>
                <div>
                  <label className="block text-soft text-xs font-mono mb-2 ml-1">Email</label>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('email')}
                    required
                  />
                </div>
                <div>
                  <label className="block text-soft text-xs font-mono mb-2 ml-1">Mensaje</label>
                  <textarea
                    rows={5}
                    placeholder="Contame de tu proyecto..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('message') + ' resize-none'}
                    required
                  />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full justify-center mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                  <span className="relative z-10 flex items-center gap-2">
                    {sending ? 'Enviando...' : <> Enviar mensaje <Send size={14} /> </>}
                  </span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Socials + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-col justify-between gap-8"
          >
            <div>
              <p className="text-ghost text-sm leading-relaxed mb-8">
                También podés encontrarme en mis redes. Siempre abierto a nuevas conversaciones, colaboraciones y oportunidades interesantes.
              </p>

              <div className="space-y-3">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visitar ${social.label} de Alejandro Fernández`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className="flex items-center gap-4 glass-card rounded-xl p-4 group hover:border-white/10 transition-all duration-300"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 flex-shrink-0"
                      style={{
                        background: `${social.color}15`,
                        border: `1px solid ${social.color}25`,
                      }}
                    >
                      <social.icon size={16} style={{ color: social.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-snow text-sm font-medium">{social.label}</div>
                      <div className="text-ghost text-xs truncate">{social.handle}</div>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-ghost/40 group-hover:text-ghost group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 flex-shrink-0"
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="glass-card rounded-2xl p-6 border border-emerald-500/15"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">Disponible ahora</span>
              </div>
              <p className="text-ghost text-xs leading-relaxed">
                Acepto proyectos nuevos. Tiempo de respuesta promedio: menos de 24hs.
                Trabajando desde El Pinar 🇺🇾, disponible para proyectos globales.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
