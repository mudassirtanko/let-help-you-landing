import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, Lock, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export const ChatPortal = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);

  return (
    <>
      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsPortalOpen(true)}
          className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-primary glow-yellow shadow-lg"
          title="Patient Portal"
        >
          <User className="w-6 h-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(true)}
          className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-background glow-yellow shadow-lg"
          title="Live Support"
        >
          <MessageSquare className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Live Chat Drawer */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-80 sm:w-96 glass-card rounded-2xl shadow-2xl z-[100] overflow-hidden border border-primary/20"
          >
            <div className="bg-primary p-4 flex justify-between items-center">
              <div className="flex items-center gap-2 text-background">
                <div className="w-8 h-8 rounded-full bg-background/20 flex items-center justify-center font-bold">
                  <Heart className="w-4 h-4" />
                </div>
                <div className="font-bold">Hospital Support</div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-background">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="h-80 p-4 overflow-y-auto bg-background/40 flex flex-col gap-3">
              <div className="bg-primary/10 p-3 rounded-lg rounded-tl-none self-start max-w-[80%] text-sm">
                Hello! How can we help you today with your medical needs?
              </div>
              <div className="bg-white/10 p-3 rounded-lg rounded-tr-none self-end max-w-[80%] text-sm">
                I'd like to inquire about general checkup availability.
              </div>
              <div className="bg-primary/10 p-3 rounded-lg rounded-tl-none self-start max-w-[80%] text-sm">
                Our general outpatient unit is available 24/7. Would you like to book an appointment?
              </div>
            </div>
            <div className="p-4 border-t border-white/10 flex gap-2">
              <Input placeholder="Type your message..." className="bg-white/5 border-white/10" />
              <Button size="icon" className="bg-primary text-background shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Patient Portal Modal */}
      <AnimatePresence>
        {isPortalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPortalOpen(false)}
              className="absolute inset-0 bg-background/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-md glass-card rounded-3xl p-8 border border-primary/30"
            >
              <button 
                onClick={() => setIsPortalOpen(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/40">
                  <Lock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Patient Portal</h3>
                <p className="text-muted-foreground">Access your medical records and prescriptions.</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Patient ID</label>
                  <Input placeholder="e.g. PR-12345" className="bg-white/5" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5" />
                </div>
                <Button 
                  onClick={() => {
                    toast.error("Demo access only. Portal is currently under maintenance.");
                    setIsPortalOpen(false);
                  }}
                  className="w-full bg-primary text-background hover:bg-primary/90 font-bold h-12"
                >
                  Login to Portal
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  Don't have an account? <span className="text-primary font-bold cursor-pointer">Register Now</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};