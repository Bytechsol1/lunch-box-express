
import React from 'react';
import { Sparkles, Utensils, Star, Zap } from 'lucide-react';

const menuItems = [
  { 
    name: 'Executive Club', 
    desc: 'Smoked turkey, maple bacon, hass avocado, hydroponic bibb lettuce, on hand-sliced sourdough.', 
    price: '$13.95', 
    img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600',
    tag: 'Executive'
  },
  { 
    name: 'Park Place Chicken Salad', 
    desc: 'House-roasted chicken, toasted georgia pecans, red grapes, on a fresh croissant.', 
    price: '$12.50', 
    img: 'https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?auto=format&fit=crop&q=80&w=600',
    tag: 'Signature'
  },
  { 
    name: 'Urban Harvest Bowl', 
    desc: 'Baby kale, roasted chickpeas, feta, lemon-tahini vinaigrette. Topped with grilled herb chicken.', 
    price: '$14.25', 
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    tag: 'Wellness'
  },
  { 
    name: 'Hickory Roast Beef', 
    desc: 'Slow-roasted beef, sharp white cheddar, horseradish aioli on a toasted urban baguette.', 
    price: '$14.95', 
    img: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=600' 
  },
];

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 md:py-32 bg-stone-100 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="bg-urban-emerald text-white px-8 py-2.5 rounded-full font-black uppercase tracking-[0.4em] text-[9px] mb-8 shadow-2xl">Premium Selection</span>
          <h2 className="text-6xl md:text-8xl font-black text-stone-900 tracking-tighter uppercase mb-6 leading-none">The Daily <br /><span className="text-emerald-800">Board.</span></h2>
          <p className="text-stone-500 text-xl font-bold max-w-2xl">Modern deli essentials for the discerning Birmingham lunch rush.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {menuItems.map((item, idx) => (
            <div key={idx} className="group flex flex-col md:flex-row bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 border border-stone-200">
              <div className="md:w-2/5 aspect-[4/5] md:aspect-auto overflow-hidden relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-[6s] group-hover:scale-110" />
                {item.tag && <span className="absolute top-8 left-8 bg-urban-emerald text-white text-[9px] font-black uppercase px-5 py-2 rounded-full shadow-2xl">{item.tag}</span>}
              </div>
              <div className="md:w-3/5 p-12 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-black text-stone-900 uppercase leading-none tracking-tight">{item.name}</h3>
                </div>
                <p className="text-stone-400 text-sm font-medium leading-relaxed mb-10">{item.desc}</p>
                <div className="mt-auto flex items-center justify-between pt-8 border-t border-stone-50">
                  <span className="text-emerald-800 font-black text-3xl">{item.price}</span>
                  <div className="text-stone-300 font-black text-[10px] uppercase tracking-widest flex items-center gap-3">
                    <Sparkles size={16} className="text-emerald-400" /> Artisan Choice
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Combo Feature */}
        <div className="mt-32 p-1.5 bg-urban-emerald rounded-[4.5rem] shadow-2xl overflow-hidden relative group">
           <div className="absolute inset-0 bg-stone-950 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
          <div className="bg-white p-12 md:p-24 rounded-[4.2rem] flex flex-col lg:flex-row items-center justify-between gap-16 text-center lg:text-left">
             <div className="flex-1">
                <div className="inline-flex items-center gap-2 text-emerald-700 mb-8">
                  <Zap size={28} fill="currentColor" />
                  <span className="text-[11px] font-black uppercase tracking-[0.4em]">The Signature Boxed Lunch</span>
                </div>
                <h3 className="text-4xl md:text-7xl font-black text-stone-900 uppercase tracking-tighter mb-10 leading-none">Complete <br />Office Fuel.</h3>
                <p className="text-stone-500 text-xl font-bold italic leading-relaxed">
                  Your choice of sandwich + Gourmet Chips + House-baked Cookie + Fresh Side Salad. <br />
                  All labeled and precisely packed for <span className="text-emerald-800 text-4xl not-italic ml-2">$15.95</span>
                </p>
             </div>
             <a href="#catering" className="bg-urban-emerald text-white px-16 py-8 rounded-[2.5rem] font-black uppercase tracking-[0.25em] text-xs hover:bg-stone-900 transition-all shadow-2xl active:scale-95 whitespace-nowrap">
                Order Boxed Lunches
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
