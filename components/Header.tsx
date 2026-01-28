
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag, MapPin } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Start', href: '#home', id: 'home' },
    { name: 'Our Kitchen', href: '#about', id: 'about' },
    { name: 'Daily Board', href: '#menu', id: 'menu' },
    { name: 'Catering', href: '#catering', id: 'catering' },
    { name: 'Visit', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="container mx-auto px-6">
        <nav className={`flex items-center justify-between px-8 py-4 rounded-3xl border border-stone-200 shadow-2xl transition-all glass-nav ${isScrolled ? 'scale-[0.98]' : 'scale-100'}`}>
          <div className="flex items-center gap-4">
            <div className="bg-urban-emerald p-2.5 rounded-2xl text-white shadow-xl rotate-[-3deg]">
              <ShoppingBag size={22} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-stone-900 leading-none tracking-tight">LUNCH BOX</span>
              <span className="text-[9px] font-black text-emerald-700 uppercase tracking-[0.3em] mt-1">Express Birmingham</span>
            </div>
          </div>

          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all relative py-2 ${
                    activeSection === link.id ? 'text-emerald-800' : 'text-stone-400 hover:text-stone-900'
                  }`}
                >
                  {link.name}
                  {activeSection === link.id && (
                    <span className="absolute -bottom-1 left-0 w-full h-1 bg-urban-emerald rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a 
              href="tel:2053224444" 
              className="hidden sm:flex items-center gap-3 bg-urban-emerald text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-stone-900 transition-all shadow-xl active:scale-95"
            >
              <Phone size={14} /> Order Express
            </a>
            <button className="lg:hidden p-2 text-stone-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-stone-950 z-[60] transition-all duration-700 lg:hidden ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="flex justify-between items-center p-10 border-b border-white/10">
           <span className="text-white font-black tracking-tighter text-2xl">LUNCH BOX.</span>
           <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
             <X size={32} />
           </button>
        </div>
        <ul className="flex flex-col items-center gap-8 mt-16 px-10">
          {navLinks.map((link) => (
            <li key={link.id} className="w-full">
              <a
                href={link.href}
                className="text-5xl font-black text-white uppercase tracking-tighter hover:text-emerald-400 block w-full text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="mt-12 w-full">
            <a href="tel:2053224444" className="flex items-center justify-center gap-4 bg-white text-stone-900 w-full py-6 rounded-3xl text-xl font-black shadow-2xl">
              <Phone size={24} /> (205) 322-4444
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
