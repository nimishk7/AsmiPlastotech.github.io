import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-graphite-black relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[2px] bg-tech-neon"></span>
              <span className="text-tech-neon font-semibold tracking-widest text-sm uppercase">
                Get In Touch
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Ready to <br />{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-cyan to-white">
                Build the Future?
              </span>
            </h2>

            <p className="text-gray-400 mb-12 font-light leading-relaxed max-w-md">
              Whether you need to scale up industrial injection molding or
              require custom polymer material engineering, our team is ready to
              deliver.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center text-tech-cyan shrink-0 border border-white/10">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">
                    Global Headquarters
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {" "}
                    D-85, MIDC, MIDC Industrial Area,
                    <br />
                    Miraj, Maharashtra 416410, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center text-tech-cyan shrink-0 border border-white/10">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">
                    Sales & Engineering
                  </h4>
                  <p className="text-gray-400 text-sm">
                    +91 78418 82437
                    <br />
                    Mon-Fri, 9am - 6pm IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center text-tech-cyan shrink-0 border border-white/10">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">
                    Email Inquiries
                  </h4>
                  <p className="text-gray-400 text-sm">
                    info@asmiplastotech.com
                    <br />
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Glassmorphism Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-dark p-8 md:p-10 rounded-2xl border-t border-t-white/20 border-l border-l-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <h3 className="text-2xl font-bold text-white mb-8">
              Send Us a Message
            </h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-tech-cyan focus:bg-white/10 transition-colors"
                    placeholder="First Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-tech-cyan focus:bg-white/10 transition-colors"
                    placeholder="Last Name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Work Email
                </label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-tech-cyan focus:bg-white/10 transition-colors"
                  placeholder="[EMAIL_ADDRESS]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-tech-cyan focus:bg-white/10 transition-colors resize-none"
                  placeholder="Tell us about your manufacturing needs..."
                />
              </div>

              <button
                type="button"
                className="w-full py-4 bg-tech-cyan text-industrial-blue font-bold tracking-widest uppercase text-sm rounded hover:bg-white transition-colors flex items-center justify-center gap-2 group"
              >
                Submit Request
                <Send
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
