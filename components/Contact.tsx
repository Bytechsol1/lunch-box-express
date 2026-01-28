
import React from 'react';
import { Phone, MapPin, Clock, ExternalLink, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-48 bg-stone-50 overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-stretch">
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-emerald-700 font-black uppercase tracking-[0.4em] text-[11px] mb-8 block">Deli Location</span>
            <h2 className="text-6xl md:text-8xl font-black text-stone-900 mb-16 tracking-tighter uppercase leading-[0.85]">At The Heart <br />Of <span className="text-emerald-700">Park Place.</span></h2>
            
            <div className="grid sm:grid-cols-2 gap-12 mb-20">
              <div className="flex flex-col items-start gap-8 group">
                <div className="bg-white p-6 rounded-[2rem] text-emerald-700 h-fit border border-stone-200 shadow-xl transition-all group-hover:bg-urban-emerald group-hover:text-white group-hover:-translate-y-2">
                  <MapPin size={36} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 mb-4 uppercase text-[10px] tracking-[0.3em]">The Counter</h4>
                  <p className="text-stone-500 text-2xl leading-tight font-bold italic">2001 Park Pl N #100<br />Birmingham, AL 35203</p>
                  <a href="https://maps.google.com/?q=Lunch+Box+Express+Birmingham+AL" target="_blank" rel="noopener noreferrer" className="text-emerald-700 text-[11px] font-black uppercase tracking-widest mt-8 flex items-center gap-4 hover:underline">Get Directions <ExternalLink size={18} /></a>
                </div>
              </div>

              <div className="flex flex-col items-start gap-8 group">
                <div className="bg-white p-6 rounded-[2rem] text-stone-900 h-fit border border-stone-200 shadow-xl transition-all group-hover:bg-stone-950 group-hover:text-white group-hover:-translate-y-2">
                  <Phone size={36} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 mb-4 uppercase text-[10px] tracking-[0.3em]">Call In Order</h4>
                  <a href="tel:2053224444" className="text-stone-900 text-4xl font-black block hover:text-emerald-700 transition-colors tracking-tighter leading-none mb-4">(205) 322-4444</a>
                  <p className="text-stone-400 text-[9px] font-black uppercase tracking-[0.3em] italic">Fast Service • Local Pickup</p>
                </div>
              </div>
            </div>

            <div className="bg-urban-emerald text-white p-16 rounded-[4rem] shadow-2xl relative overflow-hidden mt-auto border-t-[16px] border-stone-900">
              <h4 className="text-4xl font-black mb-12 uppercase tracking-tight flex items-center gap-6">
                <Clock size={44} className="text-emerald-200" /> Service Hours
              </h4>
              <div className="space-y-8">
                {[
                  { day: 'Monday - Friday', hours: '10:00 AM - 3:00 PM' },
                  { day: 'Saturday - Sunday', hours: 'Closed (Catering Only)' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-5 border-b border-white/10 last:border-0">
                    <span className="font-bold text-emerald-200 uppercase tracking-[0.2em] text-[10px]">{item.day}</span>
                    <span className="font-black text-2xl tracking-tighter">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 h-[600px] lg:h-auto">
            <div className="h-full rounded-[4.5rem] overflow-hidden shadow-2xl relative border-[20px] border-white transition-all duration-1000 group">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.8475!2d-86.807!3d33.517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88891bbbbbbb%3A0x0000000000000000!2sLunch+Box+Express!5e0!3m2!1sen!2sus!4v1234567890" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen 
                 loading="lazy"
                 title="Lunch Box Express Location"
                 className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000"
               ></iframe>
               <div className="absolute inset-0 bg-urban-emerald/10 pointer-events-none mix-blend-multiply" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
