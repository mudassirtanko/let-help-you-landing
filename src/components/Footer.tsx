import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0a0a0a] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="text-2xl font-bold text-[#FFD700] mb-2 flex items-center gap-2">
              <div className="w-10 h-10 bg-[#FFD700] rounded-lg flex items-center justify-center">
                <span className="text-[#0a0a0a] text-xl font-black">H</span>
              </div>
              FRH LAU
            </div>
            <div className="text-[#FFD700] text-xs font-bold uppercase tracking-widest mb-6 opacity-70">
              Caring Beyond Limits
            </div>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              Providing top-tier medical services to Lau and the surrounding communities with dedication, technology, and compassion.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#FFD700' }}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Departments', 'Appointments'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-zinc-400 hover:text-[#FFD700] transition-colors flex items-center gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFD700] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Departments</h4>
            <ul className="space-y-4 text-zinc-400">
              <li>Internal Medicine</li>
              <li>Pediatrics</li>
              <li>Surgery</li>
              <li>Obstetrics & Gynecology</li>
              <li>Laboratory & Pharmacy</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-400">
                <MapPin className="w-5 h-5 text-[#FFD700] shrink-0" />
                <span>Lau, Taraba State, Nigeria</span>
              </li>
              <li className="flex gap-3 text-zinc-400">
                <Phone className="w-5 h-5 text-[#FFD700] shrink-0" />
                <span>+234 470 655 91956</span>
              </li>
              <li className="flex gap-3 text-zinc-400">
                <Mail className="w-5 h-5 text-[#FFD700] shrink-0" />
                <span className="break-all">info@frhlau.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-zinc-500">
          <div>
            © {currentYear} First Referral Hospital Lau. All rights reserved.
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#FFD700]">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFD700]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};