import { motion } from 'framer-motion'
import { ArrowUpRight, Box, Layers, Settings, ShieldCheck } from 'lucide-react'

const products = [
  {
    icon: <Settings size={40} className="text-tech-cyan mb-6 group-hover:scale-110 transition-transform duration-500" />,
    title: 'Injection Molding',
    desc: 'High-volume production of intricate polymer components with micron-level precision and repeatability at scale.',
  },
  {
    icon: <Layers size={40} className="text-tech-cyan mb-6 group-hover:scale-110 transition-transform duration-500" />,
    title: 'Custom Polymer Solutions',
    desc: 'Bespoke material blending designed for extreme temperatures, chemical resistance, and high impact strength.',
  },
  {
    icon: <Box size={40} className="text-tech-cyan mb-6 group-hover:scale-110 transition-transform duration-500" />,
    title: 'Industrial Packaging',
    desc: 'Robust, lightweight, and sustainable plastic packaging solutions tailored for heavy industry and logistics.',
  },
  {
    icon: <ShieldCheck size={40} className="text-tech-cyan mb-6 group-hover:scale-110 transition-transform duration-500" />,
    title: 'Medical Grade Plastics',
    desc: 'ISO-certified cleanroom manufacturing for surgical instruments, housings, and bio-compatible materials.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export default function Products() {
  return (
    <section id="products" className="py-24 bg-industrial-blue relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-tech-neon/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-tech-cyan"></span>
              <span className="text-tech-cyan font-semibold tracking-widest text-sm uppercase">Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Next-Gen <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-neon to-polymer-white">Manufacturing Lines</span>
            </h2>
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 group text-sm font-bold uppercase tracking-widest text-gray-300 hover:text-tech-cyan transition-colors"
          >
            View All Products
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              className="group relative p-[1px] rounded-xl overflow-hidden bg-white/5 hover:bg-gradient-to-br hover:from-tech-cyan/50 hover:to-tech-neon/10 transition-all duration-500"
            >
              {/* Inner content wrapper to keep the border thin */}
              <div className="h-full w-full bg-industrial-blue rounded-xl p-8 relative flex flex-col items-start z-10">
                {product.icon}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-tech-cyan group-hover:to-white transition-all duration-300">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light mb-8 flex-grow">
                  {product.desc}
                </p>
                
                {/* Minimal line indicator */}
                <div className="w-0 h-[2px] bg-tech-cyan group-hover:w-full transition-all duration-500 mt-auto"></div>
              </div>

              {/* Glowing hover backdrop */}
              <div className="absolute inset-0 bg-tech-cyan/0 group-hover:bg-tech-cyan/20 blur-xl z-0 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
