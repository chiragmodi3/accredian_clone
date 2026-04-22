import React from 'react';
import { FileText, Settings, Cpu } from 'lucide-react';

export default function CAT() {
  return (
    <section id="cat" className="py-16 md:py-24 bg-slate-50 border-t border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900">The <span className="text-emerald-600">CAT Framework</span></h2>
        <p className="text-xs md:text-sm text-slate-500 mt-2 md:mt-3 mb-12 md:mb-20 font-medium tracking-wide uppercase">Our Proven Approach to Learning Excellence</p>

        <div className="flex flex-col md:flex-row justify-center items-center relative space-y-6 md:space-y-0">
          
          <div className="relative flex justify-center items-center md:mr-[-30px] z-10 group cursor-default">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center bg-white p-4 md:p-6 pt-6 md:pt-10 group-hover:border-emerald-500 group-hover:rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-2xl">
              <div className="group-hover:-rotate-12 transition-transform duration-700 flex flex-col items-center">
                <FileText className="w-8 h-8 md:w-12 md:h-12 text-indigo-500 mb-2 md:mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-black font-serif text-lg md:text-2xl mb-1 md:mb-2 text-slate-800">Concept</h3>
                <p className="text-[10px] md:text-xs text-slate-500 leading-relaxed max-w-[120px] md:max-w-[160px] uppercase font-bold tracking-wider hidden md:block">Foundational knowledge for deep subject understanding.</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center items-center z-20 mt-[-20px] md:mt-0 group cursor-default">
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-indigo-500 flex flex-col items-center justify-center bg-indigo-600 p-4 md:p-6 pt-6 md:pt-10 shadow-[0_0_40px_rgba(79,70,229,0.3)] group-hover:bg-emerald-600 group-hover:border-emerald-400 group-hover:scale-105 transition-all duration-500">
              <Settings className="w-10 h-10 md:w-14 md:h-14 text-white mb-2 md:mb-4 animate-[spin_10s_linear_infinite]" />
              <h3 className="font-black font-serif text-xl md:text-3xl mb-1 md:mb-2 text-white">Application</h3>
              <p className="text-[10px] md:text-xs text-indigo-200 leading-relaxed max-w-[140px] md:max-w-[180px] uppercase font-bold tracking-wider hidden md:block">Practical implementation through real-world scenarios.</p>
            </div>
          </div>

          <div className="relative flex justify-center items-center md:ml-[-30px] z-10 mt-[-20px] md:mt-0 group cursor-default">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center bg-white p-4 md:p-6 pt-6 md:pt-10 group-hover:border-emerald-500 group-hover:-rotate-12 transition-all duration-700 shadow-lg group-hover:shadow-2xl">
               <div className="group-hover:rotate-12 transition-transform duration-700 flex flex-col items-center">
                <Cpu className="w-8 h-8 md:w-12 md:h-12 text-indigo-500 mb-2 md:mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-black font-serif text-lg md:text-2xl mb-1 md:mb-2 text-slate-800">Tools</h3>
                <p className="text-[10px] md:text-xs text-slate-500 leading-relaxed max-w-[120px] md:max-w-[160px] uppercase font-bold tracking-wider hidden md:block">Resources and techniques for effective skill mastery.</p>
              </div>
            </div>
          </div>          
        </div>
      </div>
    </section>
  );
}