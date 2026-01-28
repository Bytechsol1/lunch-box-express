
import React from 'react';
import { Clock, ShoppingBag, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-48 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1 relative order-2 lg:order-1">
             <div className="grid grid-cols-2 gap-6">
                <div className="pt-12">
                   <div className="rounded-[2.5rem] overflow-hidden shadow-2xl mb-6">
                      <img src="https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&q=80&w=600" className="w-full h-64 object-cover" alt="Fresh ingredients" />
                   </div>
                   <div className="bg-urban-emerald p-10 rounded-[2.5rem] text-white text-center shadow-xl">
                      <h4 className="text-4xl font-black mb-2">100%</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Fresh Ingredients</p>
                   </div>
                </div>
                <div>
                   <div className="bg-stone-100 p-10 rounded-[2.5rem] text-stone-900 text-center shadow-xl mb-6">
                      <Award size={40} className="mx-auto mb-4 text-emerald-700" />
                      <h4 className="text-2xl font-black mb-2">LOCAL</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Birmingham Staple</p>
                   </div>
                   <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
                      <img src="https://images.unsplash.com/photo-1543353071-087092ec393a?auto=format&fit=crop&q=80&w=600" className="w-full h-80 object-cover" alt="The Deli" />
                   </div>
                </div>
             </div>
          </div>

          <div className="flex-1 order-1 lg:order-2">
            <span className="text-emerald-700 font-black uppercase tracking-[0.4em] text-[11px] mb-8 block">Downtown Since Day One</span>
            <h2 className="text-6xl md:text-8xl font-black text-stone-900 mb-10 tracking-tighter uppercase leading-[0.85]">Birmingham’s <br /><span className="text-emerald-700">Go-To Box.</span></h2>
            <p className="text-stone-500 text-xl md:text-2xl mb-12 font-medium leading-relaxed italic">
              "We didn't invent the sandwich; we just perfected the science of delivering it downtown."
            </p>
            <p className="text-stone-400 text-lg mb-16 leading-relaxed max-w-xl font-medium">
              Lunch Box Express has been fuel for the Birmingham business engine for decades. Nestled in Park Place, we specialize in high-quality deli favorites that respect your schedule. Our signature boxed lunches are more than a meal—they’re a productivity tool.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-800 shadow-sm border border-emerald-100">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 text-base uppercase mb-2">Precision Timing</h4>
                  <p className="text-sm text-stone-400 font-medium">When we say lunch is at 12, we mean 12:00. Not 12:15.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-800 shadow-sm border border-emerald-100">
                  <Heart size={28} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 text-base uppercase mb-2">Hand-Crafted</h4>
                  <p className="text-sm text-stone-400 font-medium">Every roast beef is slow-cooked, every dressing is made in-house.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
