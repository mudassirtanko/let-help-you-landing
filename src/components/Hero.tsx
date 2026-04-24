import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ba169076-2158-4563-a94e-8cc5bb5d34f0/pulse-line-c1a2b493-1777016522881.webp" 
          alt="Background Pulse" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              24/7 Specialized Medical Care
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Your <span className="text-primary text-glow">Health</span>,<br /> 
              Our Absolute <span className="text-primary text-glow">Priority</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Delivering advanced, compassionate, and accessible healthcare to the people of Lau and beyond. Experience world-class medical excellence right at your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-background hover:bg-primary/90 px-8 py-6 text-lg h-auto rounded-xl glow-yellow flex gap-2" asChild>
                <a href="#appointment">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 hover:border-primary hover:text-primary px-8 py-6 text-lg h-auto rounded-xl glass-card flex gap-2 text-white">
                <Phone className="w-5 h-5" />
                Emergency Contact
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-1">50+</div>
                <div className="text-sm text-muted-foreground">Specialists</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                <div className="text-sm text-muted-foreground">Emergency</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">10k+</div>
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-primary/20 glow-yellow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ba169076-2158-4563-a94e-8cc5bb5d34f0/hospital-hero-f5d43140-1777016522594.webp" 
                alt="3D Hospital Render" 
                className="w-full aspect-square object-cover"
              />
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 blur-[80px] rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};