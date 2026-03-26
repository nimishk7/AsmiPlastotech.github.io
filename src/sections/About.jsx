import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

import factoryTech from '../assets/factory_tech_1774508920661.png'

const metrics = [
  { value: '25+', label: 'Years Experience' },
  { value: '1.2M', label: 'Parts Produced' },
  { value: '500+', label: 'Global Clients' },
  { value: '100%', label: 'Quality Certified' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-industrial-blue overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tech-cyan/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column (Text content) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-tech-neon"></span>
              <span className="text-tech-neon font-semibold tracking-widest text-sm uppercase">About Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Pioneers in <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-cyan to-tech-neon">Advanced</span> Material Engineering
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6 font-light">
              Founded on the principles of precision and innovation, ASMI PLASTOTECH has grown into a leading force in modern industrial manufacturing. Our state-of-the-art facilities combine legacy craftsmanship with next-generation polymer science.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8 font-light">
              We specialize in complex injection molding, custom material formulations, and large-scale industrial packaging—delivering zero-defect solutions to automotive, medical, and aerospace industries worldwide.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {['Mission-Critical Precision', 'Sustainable Polymers', 'Rapid Prototyping', 'ISO 9001:2015 Certified'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 size={18} className="text-tech-cyan" />
                  {item}
                </li>
              ))}
            </ul>

            <button className="px-8 py-4 border border-white/20 hover:border-tech-cyan text-white text-sm font-bold uppercase tracking-widest rounded transition-colors group relative overflow-hidden">
              <span className="relative z-10 group-hover:text-tech-cyan transition-colors">Discover Our Legacy</span>
            </button>
          </motion.div>

          {/* Right Column (Image/Graphic) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden glass p-2 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-tech-cyan/20 to-transparent mix-blend-overlay z-10"></div>
              <img 
                src={factoryTech} 
                alt="High-Tech Plastic Manufacturing" 
                className="rounded-xl w-full h-[500px] object-cover filter contrast-125 saturate-50 hover:saturate-100 transition-all duration-700"
              />
              
              {/* Overlay stats box */}
              <div className="absolute -bottom-6 -left-6 md:bottom-8 md:-left-12 bg-black/40 backdrop-blur-xl p-6 rounded-xl border border-white/10 border-l-4 border-l-tech-cyan z-20 shadow-2xl">
                <div className="text-3xl font-bold tracking-tighter text-white mb-1">Zero</div>
                <div className="text-sm text-gray-400 uppercase tracking-widest">Defect Tolerance</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Counter Divider */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-white/10 pt-16"
        >
          {metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 mb-2">
                {metric.value}
              </span>
              <span className="text-sm font-semibold text-tech-cyan uppercase tracking-widest">{metric.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
