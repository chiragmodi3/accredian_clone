"use client";
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'stats', label: 'Stats' },
    { id: 'clients', label: 'Clients' },
    { id: 'edge', label: 'Accredian Edge' },
    { id: 'cat', label: 'CAT' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'testimonials', label: 'Testimonials' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let currentActive = 'home';
      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element && window.scrollY >= element.offsetTop - 150) {
          currentActive = link.id;
        }
      }
      setActiveSection(currentActive);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    setIsMobileMenuOpen(false); 
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-emerald-100 shadow-[0_4px_30px_rgba(0,0,0,0.05)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          <div 
            className="flex-shrink-0 flex flex-col cursor-pointer group"
            onClick={(e) => handleNavClick(e, 'home')}
          >
            <span className="text-2xl md:text-3xl font-serif font-black text-slate-900 tracking-tighter group-hover:text-emerald-600 transition-colors duration-500">
              accredian<span className="text-emerald-500">.</span>
            </span>
            <span className="text-[7px] md:text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-[-4px]">credentials that matter</span>
          </div>

          <div className="hidden lg:flex space-x-8 text-sm font-bold text-slate-600 uppercase tracking-wide">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`pb-1 relative overflow-hidden group transition-colors duration-300 ${
                  activeSection === link.id ? 'text-emerald-600' : 'hover:text-emerald-500'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-emerald-500 transform origin-left transition-transform duration-300 ease-out ${
                  activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </a>
            ))}
          </div>

          <div className="lg:hidden flex items-center">
             <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-emerald-600 focus:outline-none"
             >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-white shadow-xl border-b border-emerald-100 py-4 flex flex-col space-y-4 px-6 z-40">
           {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`text-sm font-bold uppercase tracking-wide py-2 border-b border-slate-100 ${
                  activeSection === link.id ? 'text-emerald-600' : 'text-slate-600'
                }`}
              >
                {link.label}
              </a>
            ))}
        </div>
      )}
    </nav>
  );
}