import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import logo from '../assets/asmi_logo_1774508884002.png'

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About Us', to: 'about' },
  { name: 'Products', to: 'products' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3 backdrop-blur-xl bg-industrial-blue/80 border-b border-white/5 shadow-lg' : 'py-5 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          
          <div className="flex items-center gap-3 cursor-pointer">
            <Link to="home" smooth={true} duration={800} offset={-80} className="flex gap-3 items-center">
              <img src={logo} alt="ASMI PLASTOTECH Logo" className="h-10 w-auto object-contain rounded-md" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-widest text-white leading-none">ASMI</span>
                <span className="text-[0.65rem] tracking-[0.2em] text-tech-cyan">PLASTOTECH</span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={800}
                offset={-80}
                className="text-sm font-medium text-polymer-white/80 hover:text-tech-cyan cursor-pointer transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-tech-cyan transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to="contact" smooth={true} duration={800} offset={-80}>
              <button className="px-6 py-2.5 text-sm font-bold bg-tech-neon/10 border border-tech-neon/50 text-tech-cyan rounded hover:bg-tech-neon hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(58,134,255,0.3)] hover:shadow-[0_0_25px_rgba(58,134,255,0.6)]">
                Contact Us
              </button>
            </Link>
          </div>

          <button
            className="md:hidden text-white hover:text-tech-cyan transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-industrial-blue/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8 pt-20"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={800}
                offset={-80}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold text-white hover:text-tech-cyan transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link to="contact" smooth={true} duration={800} offset={-80} onClick={() => setMobileMenuOpen(false)}>
              <button className="px-8 py-3 mt-4 text-lg font-bold bg-tech-cyan text-industrial-blue rounded shadow-[0_0_15px_rgba(0,212,255,0.5)]">
                Contact Us
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
