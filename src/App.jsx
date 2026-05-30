import Cursor from './components/Cursor'
import WhatsAppButton from './components/WhatsAppButton'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Tools from './components/Tools'
import Services from './components/Services'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Teaching from './components/Teaching'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor — hidden on touch devices */}
      <div className="hidden md:block">
        <Cursor />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Tools />
        <Services />
        <Experience />
        <Projects />
        <Teaching />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
