import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, Heart, FlaskConical, Pill, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Activity className="w-8 h-8" />,
    title: 'General Outpatient Care',
    desc: 'Routine checkups, diagnosis, and treatment for common illnesses with personalized attention.'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Emergency Services',
    desc: '24/7 emergency unit equipped to handle critical situations with high speed and precision.'
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Maternal & Child Health',
    desc: 'Comprehensive care for mothers and children including antenatal, delivery, and postnatal services.'
  },
  {
    icon: <FlaskConical className="w-8 h-8" />,
    title: 'Laboratory Services',
    desc: 'Modern diagnostic laboratory providing accurate and fast results for all medical tests.'
  },
  {
    icon: <Pill className="w-8 h-8" />,
    title: 'Pharmacy Services',
    desc: 'Well-stocked pharmacy providing genuine medications and professional pharmaceutical advice.'
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'HIV Care & Support',
    desc: 'Confidential testing, professional counseling, and effective treatment services for all patients.'
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold uppercase tracking-widest mb-4">Our Services</h2>
          <h3 className="text-4xl font-bold mb-6">Comprehensive Medical Solutions</h3>
          <p className="text-muted-foreground">
            We offer a wide range of medical services designed to meet the unique needs of our community, delivered with expertise and modern technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl neon-border group hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-3 text-white">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};