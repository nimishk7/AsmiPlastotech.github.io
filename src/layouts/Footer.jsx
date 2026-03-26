import { Link } from "react-scroll";
import { Globe, Share2, Link2, Mail } from "lucide-react";

import logo from "../assets/asmi_logo_1774508884002.png";

export default function Footer() {
  return (
    <footer className="bg-graphite-black pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Animated Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-tech-cyan to-transparent opacity-50"></div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="ASMI Logo"
                className="h-10 w-auto object-contain rounded-md grayscale opacity-80"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-widest text-white leading-none">
                  ASMI
                </span>
                <span className="text-[0.65rem] tracking-[0.2em] text-tech-cyan">
                  PLASTOTECH
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Engineering the future of plastic manufacturing with precision,
              innovation, and sustainability.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-gray-400 hover:text-tech-cyan hover:border-tech-cyan transition-colors"
              >
                <Globe size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-gray-400 hover:text-tech-cyan hover:border-tech-cyan transition-colors"
              >
                <Share2 size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-gray-400 hover:text-tech-cyan hover:border-tech-cyan transition-colors"
              >
                <Link2 size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {["Home", "About Us", "Products"].map((link) => (
                <li key={link}>
                  <Link
                    to={link.toLowerCase().replace(" ", "")}
                    smooth={true}
                    duration={800}
                    className="text-sm text-gray-400 hover:text-tech-cyan transition-colors cursor-pointer"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">
              Services
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">
                Injection Molding
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Custom Polymers
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Industrial Packaging
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Material Engineering
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                D-85, MIDC, MIDC Industrial Area, Miraj, Maharashtra 416410
              </li>
              <li>+91 78418 82437</li>
              <li className="flex items-center gap-2 text-tech-cyan hover:text-tech-neon transition-colors cursor-pointer">
                <Mail size={16} /> info@asmiplastotech.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 ASMI PLASTOTECH. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
