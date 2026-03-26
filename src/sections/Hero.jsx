import { motion } from 'framer-motion'
import { ArrowDown, ChevronRight } from 'lucide-react'
import { Link } from 'react-scroll'

import heroBg from '../assets/hero_bg_1774508900490.png'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 50, damping: 15 },
  },
}

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with Parallax Feel (handled via simple fixed attachment or Framer scroll later, keeping simple for robust performance) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})`, backgroundAttachment: 'fixed' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-industrial-blue/70 via-industrial-blue/60 to-industrial-blue z-0"></div>
      </div>

      <div className="container relative z-10 px-6 max-w-7xl mx-auto flex flex-col items-start justify-center pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <span className="w-12 h-[2px] bg-tech-cyan"></span>
            <span className="text-tech-cyan font-semibold tracking-widest text-sm uppercase">Welcome to ASMI</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants} 
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
          >
            Engineering the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-cyan to-tech-neon relative">
              Future of Plastic
              {/* Subtle glow underneath */}
              <span className="absolute inset-0 bg-tech-cyan/20 blur-2xl -z-10"></span>
            </span> 
            <br className="hidden md:block" /> Manufacturing
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 font-light leading-relaxed"
          >
            Precision. Innovation. Sustainability. We deliver cutting-edge polymer solutions and industrial manufacturing excellence.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5">
            <Link to="products" smooth={true} duration={800} offset={-80}>
              <button className="group relative px-8 py-4 bg-white text-industrial-blue font-bold rounded overflow-hidden flex items-center gap-2">
                <span className="relative z-10">Explore Products</span>
                <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-tech-cyan transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 z-0"></div>
              </button>
            </Link>
            
            <Link to="contact" smooth={true} duration={800} offset={-80}>
              <button className="group px-8 py-4 border border-white/20 glass backdrop-blur-md text-white font-bold rounded hover:bg-white/10 transition-colors flex items-center gap-2">
                Contact Us
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 cursor-pointer hover:text-tech-cyan transition-colors"
      >
        <Link to="about" smooth={true} duration={800} offset={-80} className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  )
}
