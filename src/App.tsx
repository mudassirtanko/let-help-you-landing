import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { AppointmentForm } from './components/AppointmentForm';
import { News } from './components/News';
import { ChatPortal } from './components/ChatPortal';
import { Footer } from './components/Footer';
import { Toaster } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';

const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[200] bg-[#0a0a0a] flex flex-col items-center justify-center"
  >
    <div className="relative">
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-24 h-24 bg-[#FFD700]/20 rounded-full flex items-center justify-center"
      >
        <Activity className="w-12 h-12 text-[#FFD700]" />
      </motion.div>
      <div className="absolute inset-0 border-2 border-[#FFD700] rounded-full animate-ping opacity-25" />
    </div>
    <motion.h2 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="mt-8 text-2xl font-bold text-[#FFD700] uppercase tracking-[0.3em]"
      style={{ textShadow: '0 0 10px rgba(255, 215, 0, 0.6)' }}
    >
      FRH LAU
    </motion.h2>
  </motion.div>
);

const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    :root {
      --background: #0a0a0a;
      --foreground: #ffffff;
      --primary: #FFD700;
      --primary-foreground: #000000;
      --card: #121212;
      --card-foreground: #ffffff;
      --border: #27272a;
      --ring: #FFD700;
    }
    
    .glow-yellow {
      box-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
    }
    
    .glow-yellow-lg {
      box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
    }
    
    .text-glow {
      text-shadow: 0 0 10px rgba(255, 215, 0, 0.6);
    }
    
    .glass-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .neon-border {
      border: 1px solid rgba(255, 215, 0, 0.2);
      transition: all 0.3s ease;
    }
    
    .neon-border:hover {
      border-color: #FFD700;
      box-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: #0a0a0a;
      color: #ffffff;
    }
  `}} />
);

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const departments = [
    { name: "Internal Medicine", desc: "Expert diagnosis and medical treatment." },
    { name: "Pediatrics", desc: "Specialized care for children and infants." },
    { name: "Surgery", desc: "Advanced surgical procedures and recovery." },
    { name: "Obstetrics & Gynecology", desc: "Women's health and maternity services." },
    { name: "Laboratory Unit", desc: "High-precision diagnostic testing." },
    { name: "Pharmacy Unit", desc: "Full range of medical supplies." }
  ];

  const whyChooseUs = [
    { title: "Experienced Medical Professionals", desc: "Our team consists of highly trained doctors and nurses with decades of combined experience." },
    { title: "Modern Equipment", desc: "We invest in the latest diagnostic and treatment technologies for better patient outcomes." },
    { title: "Affordable Healthcare", desc: "Quality medical care shouldn't be a luxury. We offer competitive and fair pricing." },
    { title: "24/7 Availability", desc: "We are always open, ready to handle emergencies and routine care at any time of day." }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-background">
      <GlobalStyles />
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <Toaster position="top-center" theme="dark" richColors />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <About />
        
        <section id="departments" className="py-24 border-y border-white/5 bg-gradient-to-b from-background to-[#0d0d0d]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-primary font-semibold uppercase tracking-widest mb-4">Our Core Units</h2>
              <h3 className="text-4xl font-bold mb-6">Specialized Departments</h3>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-6 rounded-xl border border-white/5 hover:border-primary/40 transition-all"
                >
                  <h4 className="text-lg font-bold text-primary mb-2">{dept.name}</h4>
                  <p className="text-sm text-muted-foreground">{dept.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-primary text-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter">Ready to prioritize your health?</h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto font-medium opacity-90">
              Join thousands of satisfied patients who trust First Referral Hospital Lau for their medical needs.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-background text-primary px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all">
                Book An Appointment
              </button>
              <button className="bg-background/20 backdrop-blur-md text-background px-10 py-4 rounded-full font-bold text-lg border border-background hover:bg-background hover:text-primary transition-all">
                Contact Support
              </button>
            </div>
          </div>
        </section>

        <Services />

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-primary font-semibold uppercase tracking-widest mb-4">Why Choose Us</h2>
                <h3 className="text-4xl font-bold mb-12">Setting the Gold Standard in Regional Healthcare</h3>
                <div className="space-y-8">
                  {whyChooseUs.map((item, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0 flex items-center justify-center text-primary font-bold text-xl">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                        <p className="text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden glow-yellow border border-primary/20">
                  <img 
                    src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ba169076-2158-4563-a94e-8cc5bb5d34f0/medical-icons-set-575d46a0-1777016522148.webp" 
                    alt="Medical Excellence" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#0d0d0d] overflow-hidden">
          <div className="container mx-auto px-4">
             <h2 className="text-center text-primary font-semibold uppercase tracking-widest mb-16">Testimonials</h2>
             <div className="grid md:grid-cols-2 gap-8">
               <motion.div 
                 whileHover={{ y: -5 }}
                 className="glass-card p-10 rounded-3xl border-l-4 border-primary"
               >
                 <div className="flex gap-1 text-primary mb-6">
                   {[...Array(5)].map((_, i) => <Activity key={i} className="w-4 h-4 fill-primary" />)}
                 </div>
                 <p className="text-xl italic mb-8 text-foreground/90">
                   "Excellent care and professional staff. I felt safe and well-treated from the moment I walked in. The specialists really listen to your concerns."
                 </p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">JD</div>
                   <div>
                     <div className="font-bold">John Doe</div>
                     <div className="text-sm text-muted-foreground">Lau Resident</div>
                   </div>
                 </div>
               </motion.div>

               <motion.div 
                 whileHover={{ y: -5 }}
                 className="glass-card p-10 rounded-3xl border-l-4 border-primary"
               >
                 <div className="flex gap-1 text-primary mb-6">
                   {[...Array(5)].map((_, i) => <Activity key={i} className="w-4 h-4 fill-primary" />)}
                 </div>
                 <p className="text-xl italic mb-8 text-foreground/90">
                   "The hospital environment is clean and modern. Highly recommended for maternal care. They made my delivery experience smooth and stress-free."
                 </p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">AS</div>
                   <div>
                     <div className="font-bold">Aisha Sani</div>
                     <div className="text-sm text-muted-foreground">Patient</div>
                   </div>
                 </div>
               </motion.div>
             </div>
          </div>
        </section>

        <AppointmentForm />
        
        <News />
        
        <ChatPortal />
      </main>

      <Footer />
    </div>
  );
}

export default App;