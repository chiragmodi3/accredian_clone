import React from 'react';
import { Lightbulb, Cpu, Users, BarChart, Settings, Globe, Banknote } from 'lucide-react';

export default function Domain() {
  const domains = [
    { icon: Lightbulb, title: "Product & Innovation Hub" },
    { icon: Cpu, title: "Gen-AI Mastery" },
    { icon: Users, title: "Leadership Elevation" },
    { icon: BarChart, title: "Tech & Data Insights" },
    { icon: Settings, title: "Operations Excellence" },
    { icon: Globe, title: "Digital Enterprise" },
    { icon: Banknote, title: "Fintech Innovation Lab" }
  ];

  return (
    <section className="py-12 md:py-20 bg-slate-50 md:bg-slate-100 border-t border-slate-200 md:border-none">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900">Our <span className="text-indigo-600">Domain Expertise</span></h2>
        <p className="text-[10px] md:text-sm text-slate-500 mt-2 md:mt-3 mb-10 md:mb-14 font-medium uppercase tracking-widest">Specialized Programs Designed to Fuel Innovation</p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {domains.map((domain, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-full md:rounded-none md:rounded-tl-2xl md:rounded-br-2xl shadow-sm py-2.5 px-4 md:p-6 border border-slate-200 md:border-t-0 md:border-r-0 md:border-b-0 md:border-l-4 md:border-l-indigo-500 flex flex-row md:flex-col items-center justify-start md:justify-center hover:shadow-md md:hover:shadow-[0_10px_30px_rgba(79,70,229,0.15)] hover:-translate-y-1 md:hover:-translate-y-2 md:hover:border-l-emerald-500 transition-all duration-300 group cursor-pointer ${
                i === domains.length - 1 ? 'col-span-2 md:col-span-1 mx-auto w-max px-6 md:w-full md:px-6 md:mx-0 flex justify-center' : ''
              }`}
            >
              <div className="md:bg-slate-50 md:p-4 rounded-full mr-2.5 md:mr-0 md:mb-4 group-hover:bg-indigo-50 transition-colors duration-300 shrink-0 flex items-center justify-center">
                <domain.icon className="w-4 h-4 md:w-8 md:h-8 text-indigo-500 group-hover:text-emerald-500 transition-colors duration-300 md:group-hover:scale-110" />
              </div>
              <h3 className="font-bold text-[9px] md:text-sm text-slate-800 uppercase md:tracking-wide group-hover:text-indigo-900 text-left md:text-center leading-tight">
                {domain.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}