import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export const About = () => {
  const values = [
    'Excellence in Care',
    'Integrity & Transparency',
    'Compassion for Patients',
    'Modern Innovation',
    'Patient-Centered Approach',
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10" style={{ boxShadow: '0 0 15px rgba(255, 215, 0, 0.3)' }}>
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ba169076-2158-4563-a94e-8cc5bb5d34f0/doctor-portrait-fef787dd-1777016523226.webp" 
                  alt="Medical Excellence" 
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-xl border border-[#FFD700]/30 z-20 max-w-[200px]">
                <div className="text-[#FFD700] font-bold text-xl mb-1">15+ Years</div>
                <p className="text-sm text-white/80">Leading healthcare in Taraba State.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-[#FFD700] font-semibold uppercase tracking-widest mb-4">About First Referral Hospital Lau</h2>
            <h3 className="text-4xl lg:text-5xl font-bold mb-6 text-white">Pioneering Healthcare with <span className="text-[#FFD700]">Compassion</span></h3>
            <p className="text-zinc-400 text-lg mb-8">
              First Referral Hospital Lau is a leading healthcare facility committed to providing high-quality medical services with modern technology and experienced professionals. We serve as a primary referral center, ensuring that patients receive specialized care promptly and efficiently.
            </p>
            <p className="text-zinc-400 text-lg mb-8 italic border-l-2 border-[#FFD700] pl-6">
              "Our mission is to improve lives through excellence in healthcare delivery, innovation, and compassion."
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#FFD700]/20 flex items-center justify-center border border-[#FFD700]/50">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
                  </div>
                  <span className="text-white font-medium">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};