import React from 'react';

export default function Partners() {
  return (
    <section id="clients" className="py-12 md:py-16 bg-white overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900">Our Proven <span className="text-indigo-600">Partnerships</span></h2>
        <p className="text-[10px] md:text-sm text-slate-500 mt-2 md:mt-3 mb-10 md:mb-12 font-medium uppercase tracking-wide">
          Successful Collaborations With the <span className="text-indigo-600">Industry's Best</span>
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-10 md:gap-16 opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            
            <div className="flex flex-col items-center font-serif font-bold tracking-tighter hover:scale-110 transition-transform duration-300">
              <span className="text-[#fbb900] text-3xl md:text-4xl leading-none">R</span>
              <span className="text-[10px] md:text-xs font-sans tracking-normal font-normal">Reliance</span>
              <span className="text-[6px] md:text-[8px] font-sans">Industries Limited</span>
            </div>
            
            <div className="text-2xl md:text-3xl font-black italic text-blue-700 tracking-tighter hover:scale-110 transition-transform duration-300">
              HCL
            </div>
            
            <div className="text-2xl md:text-4xl font-black text-blue-800 tracking-widest border-t-2 border-b-2 md:border-t-4 md:border-b-4 border-blue-800 hover:scale-110 transition-transform duration-300 px-1">
              IBM
            </div>
            
            <div className="flex flex-col items-center hover:scale-110 transition-transform duration-300">
              <span className="text-2xl md:text-3xl font-bold text-[#004a80] italic">CRIF</span>
              <span className="text-[6px] md:text-[8px] text-[#e65c00]">Together to the next level</span>
            </div>
            
            <div className="text-3xl md:text-4xl font-black text-red-600 tracking-tighter hover:scale-110 transition-transform duration-300">
              ADP
            </div>
            
            <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 md:border-4 border-[#00a3e0] flex items-center justify-center relative bg-white overflow-hidden text-xs md:text-base font-bold text-[#00a3e0] hover:scale-110 hover:rotate-12 transition-all duration-300">
              BAYER
            </div>            
        </div>
      </div>
    </section>
  );
}