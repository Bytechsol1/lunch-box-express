
import React from 'react';
import { Facebook, Instagram, Twitter, ShoppingBag, Heart, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-100 pt-32 pb-16 overflow-hidden relative border-t-2 border-stone-200">
      <div className="container mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-4 mb-10">
               <div className="bg-urban-emerald p-3 rounded-2xl shadow-xl">
                 <ShoppingBag size={24} className="text-white" />
               </div>
               <span className="text-2xl font-black text-stone-900 leading-none tracking-tighter">LUNCH BOX</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed font-bold mb-10">
              Freshly made deli essentials for the Birmingham business community. Precision-packed, perfectly timed, every day.
            </p>
            <div className="flex gap-5">
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="bg-white p-4 rounded-2xl text-stone-300 hover:text-urban-emerald hover:bg-white transition-all shadow-md">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-[11px] uppercase tracking-[0.4em] mb-10 text-emerald-800">Resources</h4>
            <ul className="space-y-6 text-[11px] font-black text-stone-500 uppercase tracking-widest">
              <li><a href="#menu" className="hover:text-stone-900 transition-colors">Daily Menu</a></li>
              <li><a href="#catering" className="hover:text-stone-900 transition-colors">Catering Tier</a></li>
              <li><a href="#about" className="hover:text-stone-900 transition-colors">Our Kitchen</a></li>
              <li><a href="#contact" className="hover:text-stone-900 transition-colors">Find The Box</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[11px] uppercase tracking-[0.4em] mb-10 text-emerald-800">Contact</h4>
            <ul className="space-y-6 text-[11px] font-black text-stone-500 uppercase tracking-widest">
              <li>(205) 322-4444</li>
              <li>2001 Park Pl N #100</li>
              <li>Birmingham, AL 35203</li>
              <li>hello@lunchboxexpress.com</li>
            </ul>
          </div>

          <div className="bg-urban-emerald p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group border-t-8 border-stone-900">
            <h4 className="font-black text-2xl mb-6 uppercase tracking-tight text-white">Specials List</h4>
            <p className="text-[10px] text-emerald-100 mb-8 leading-relaxed font-black uppercase tracking-[0.2em]">Join the loop for our daily signature sandwich and bowl specials.</p>
            <form className="flex flex-col gap-4">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-white/10 border-white/10 rounded-2xl px-6 py-5 text-xs font-black text-white focus:ring-2 focus:ring-emerald-300 outline-none w-full placeholder:text-emerald-100/50"
                />
                <Mail size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/30" />
              </div>
              <button className="bg-white text-urban-emerald px-6 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all shadow-xl hover:bg-stone-900 hover:text-white">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.3em] italic">© 2024 Lunch Box Express. Park Place North, Birmingham. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-stone-300">
             <Heart size={18} className="text-emerald-600" fill="currentColor" />
             <span className="text-[10px] font-black uppercase tracking-widest">Fueled By Birmingham</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
