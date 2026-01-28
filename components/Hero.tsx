
import React from 'react';
import { ArrowRight, Briefcase, Zap, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-stone-100">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-urban-emerald hidden lg:block" />
      <div className="absolute bottom-0 left-0 w-full h-1/4 grid-pattern opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-10 bg-white px-6 py-2 rounded-2xl shadow-xl border border-stone-200">
              <Zap size={16} className="text-emerald-600" />
              <span className="text-stone-900 font-black uppercase tracking-[0.25em] text-[10px]">Fast Lunch • Downtown Delivery</span>
            </div>
            
            <h1 className="text-7xl md:text-[8rem] font-black mb-10 leading-[0.85] tracking-tighter text-stone-900 uppercase">
              The <span className="text-emerald-700">Art</span> of <br />
              <span className="italic">Quick.</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-14 text-stone-500 leading-relaxed font-medium max-w-xl">
              Birmingham's executive deli. We curate artisan ingredients into precisely packed boxed lunches for the downtown business rush.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mb-16">
              <a 
                href="#menu" 
                className="bg-urban-emerald text-white px-12 py-7 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all shadow-2xl hover:bg-stone-950 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
              >
                The Daily Menu <ArrowRight size={20} />
              </a>
              <a 
                href="#catering" 
                className="bg-white text-stone-900 border-2 border-stone-200 px-12 py-7 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs transition-all hover:border-urban hover:text-emerald-800 flex items-center justify-center gap-3"
              >
                <Briefcase size={20} /> Catering Portal
              </a>
            </div>

            <div className="flex flex-wrap gap-10 items-center pt-10 border-t border-stone-200">
              {[
                { label: 'Fresh Daily', icon: ShieldCheck },
                { label: 'Boxed Lunch Specialists', icon: Zap },
                { label: 'Park Place Classic', icon: Briefcase }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon size={18} className="text-emerald-600" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 relative w-full max-w-2xl lg:max-w-none">
            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(6,78,59,0.25)] border-[16px] border-white group">
              <img 
                src="https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?auto=format&fit=crop&q=80&w=1200" 
                alt="Signature Sandwich" 
                className="w-full aspect-square object-cover transition-transform duration-[8s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end p-12">
                <span className="text-white text-3xl font-black uppercase tracking-tighter">Artisan Sourdough.</span>
              </div>
            </div>
            {/* Geometric Accent */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-100 rounded-[3rem] -z-10 rotate-12" />
            <div className="absolute -top-10 -right-10 w-32 h-32 border-8 border-urban/20 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
