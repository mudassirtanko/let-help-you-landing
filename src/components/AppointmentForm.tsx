import React from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, Send } from 'lucide-react';

export const AppointmentForm = () => {
  const departments = [
    'Internal Medicine',
    'Pediatrics',
    'Surgery',
    'Obstetrics & Gynecology',
    'Laboratory Unit',
    'Pharmacy Unit'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Appointment Request Sent! We will contact you shortly.');
  };

  return (
    <section id="appointment" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="glass-card max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-2/5 bg-[#FFD700] p-12 text-[#0a0a0a] flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">Book Your Visit</h3>
              <p className="text-[#0a0a0a]/80 mb-8 font-medium">
                Fill in your details and schedule a visit with our medical specialists. We prioritize your health and time.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
                    <CalendarIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold">Fast Response</div>
                    <div className="text-sm opacity-70">Within 24 hours</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold">Easy Process</div>
                    <div className="text-sm opacity-70">Online & Offline</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <div className="text-sm uppercase tracking-widest opacity-60 mb-2">Call Us Directly</div>
              <div className="text-2xl font-black">+234 470 655 91956</div>
            </div>
          </div>

          <div className="lg:w-3/5 p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="bg-white/5 border-white/10 text-white" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">Phone Number</Label>
                  <Input id="phone" placeholder="+234..." className="bg-white/5 border-white/10 text-white" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 text-white" required />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-white">Department</Label>
                  <Select required>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1a1a1a] border-white/10 text-white">
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept.toLowerCase()}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-white">Preferred Date</Label>
                  <Input id="date" type="date" className="bg-white/5 border-white/10 text-white" required />
                </div>
              </div>

              <Button type="submit" className="w-full bg-[#FFD700] text-[#0a0a0a] hover:bg-[#FFD700]/90 py-6 text-lg font-bold rounded-xl mt-4 glow-yellow">
                Confirm Appointment
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};