import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="py-10 bg-surface border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-snow">AF</span>
          <span className="text-indigo-400 font-display font-bold">.</span>
          <span className="text-ghost text-sm ml-2">
            © {new Date().getFullYear()} Alejandro Fernández · El Pinar, Uruguay
          </span>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-ghost text-xs font-mono">
            Hecho con React + Vite + TailwindCSS
          </span>
          <button
            onClick={scrollTop}
            className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-300 group"
          >
            <ArrowUp size={14} className="text-ghost group-hover:text-indigo-400 transition-colors" />
          </button>
        </div>
      </div>
    </footer>
  )
}
