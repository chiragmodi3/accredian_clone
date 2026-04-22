import React from 'react';
import { BarChart, Monitor, Laptop } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900">How We <span className="text-indigo-600">Deliver Results</span> That Matter?</h2>
        <p className="text-xs md:text-sm text-slate-500 mt-2 md:mt-3 mb-16 md:mb-20 font-medium tracking-wide uppercase">A Structured Three-Step Approach to <span className="text-emerald-600">Skill Development</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-10">
          {[
            { step: "01", icon: BarChart, title: "Skill Gap Analysis", desc: "Assess team skill gaps and developmental needs." },
            { step: "02", icon: Monitor, title: "Customized Training Plan", desc: "Create a tailored roadmap addressing organizational goals." },
            { step: "03", icon: Laptop, title: "Flexible Program Delivery", desc: "Deliver adaptable programs aligned with industry needs." }
          ].map((item, i) => (
            <div key={i} className="relative bg-slate-50 border-2 border-slate-900 rounded-none p-8 md:p-10 pt-12 md:pt-16 text-center md:text-left flex flex-col items-center md:items-start group hover:-translate-y-2 md:hover:-translate-y-4 hover:shadow-[8px_8px_0px_0px_rgba(16,185,129,1)] md:hover:shadow-[12px_12px_0px_0px_rgba(16,185,129,1)] transition-all duration-300">
               <div className="absolute -top-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:-left-6 w-12 h-12 md:w-16 md:h-16 bg-emerald-400 border-2 border-slate-900 flex items-center justify-center font-black text-xl md:text-2xl text-slate-900 group-hover:bg-indigo-400 group-hover:rotate-12 transition-all duration-300">
                 {item.step}
               </div>
               
               <div className="w-14 h-14 md:w-16 md:h-16 bg-slate-900 flex items-center justify-center text-emerald-400 mb-6 md:mb-8 border-2 border-slate-900 rounded-br-2xl group-hover:rounded-none transition-all">
                 <item.icon className="w-6 h-6 md:w-8 md:h-8 group-hover:scale-125 transition-transform" />
               </div>
               
               <h3 className="font-black font-serif text-xl md:text-2xl mb-3 md:mb-4 text-slate-900">{item.title}</h3>
               <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium uppercase tracking-wide">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}