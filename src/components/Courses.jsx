import React from 'react';
import Image from 'next/image';
import { Monitor, GraduationCap, Briefcase } from 'lucide-react';

export default function Courses() {
  const courses = [
    { img: "https://images.unsplash.com/photo-1552664730-d307ca884978", title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificate" },
    { img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", title: "Industry Specific", desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing" },
    { img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71", title: "Topic Specific", desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud" },
    { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2", title: "Level Specific", desc: "Senior Leadership, Mid-Career Professionals, Freshers" }
  ];

  return (
    <>
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900">Tailored <span className="text-emerald-600">Course Segmentation</span></h2>
          <p className="text-[10px] md:text-sm text-slate-500 mt-2 md:mt-3 mb-10 md:mb-14 font-medium uppercase tracking-widest">Explore Custom-fit Courses Designed to Address Every Professional Focus</p>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {courses.map((course, i) => (
              <div key={i} className="min-w-[85vw] sm:min-w-[45vw] md:min-w-0 snap-center bg-slate-50 rounded-2xl md:rounded-none shadow-md overflow-hidden border border-slate-200 group hover:shadow-2xl md:hover:-translate-y-2 transition-all duration-500 relative shrink-0">
                <div className="h-48 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <Image 
                    src={`${course.img}?auto=format&fit=crop&w=600&q=80`} 
                    alt={course.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-125 transition-transform duration-700 ease-in-out" 
                  />
                </div>
                <div className="p-6 relative z-20 bg-white group-hover:bg-emerald-500 transition-colors duration-500 h-full">
                  <h3 className="font-black font-serif text-lg md:text-xl text-slate-800 group-hover:text-white mb-2 transition-colors">{course.title}</h3>
                  <p className="text-[11px] md:text-xs text-slate-500 group-hover:text-emerald-50 transition-colors uppercase tracking-widest leading-relaxed">{course.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex md:hidden justify-center items-center space-x-2 mt-4">
            <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 rounded-3xl md:rounded-tl-[4rem] md:rounded-br-[4rem] md:rounded-tr-md md:rounded-bl-md overflow-hidden flex flex-col md:flex-row text-white shadow-2xl relative">
            
            <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl animate-[pulse_6s_ease-in-out_infinite]"></div>

            <div className="hidden md:block md:w-5/12 relative min-h-[350px]">
               <Image 
                 src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" 
                 alt="Team working" 
                 fill
                 sizes="(max-width: 768px) 100vw, 50vw"
                 className="object-cover opacity-40 mix-blend-luminosity"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-transparent to-indigo-900/90 md:to-indigo-900"></div>
            </div>
            
            <div className="w-full md:w-7/12 p-8 md:p-14 relative z-10 flex flex-col justify-center">
              <p className="text-emerald-400 text-[10px] md:text-xs font-bold mb-2 tracking-[0.2em] uppercase">Who Should Join?</p>
              <h2 className="text-2xl md:text-5xl font-serif font-black mb-8 md:mb-10">Strategic Skill Enhancement</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-10">
                {[
                  { icon: Monitor, title: "Tech Professionals", desc: "Enhance expertise, embrace tech, drive innovation." },
                  { icon: Monitor, title: "Non-Tech Professionals", desc: "Adapt digitally, collaborate in tech environments.", extra: "x" },
                  { icon: GraduationCap, title: "Emerging Professionals", desc: "Develop powerful skills for rapid career growth." },
                  { icon: Briefcase, title: "Senior Professionals", desc: "Strengthen leadership, enhance strategic decisions." }
                ].map((item, i) => (
                  <div key={i} className="flex flex-row md:flex-col items-start group">
                    <div className="shrink-0 bg-white/5 w-12 h-12 md:w-12 md:h-12 rounded-xl md:rounded-tl-xl md:rounded-br-xl flex items-center justify-center mr-4 md:mr-0 md:mb-4 border border-white/10 group-hover:border-emerald-400 group-hover:bg-emerald-500/20 transition-all duration-300">
                      <item.icon className="w-5 h-5 md:w-6 h-6 text-emerald-300 group-hover:text-emerald-400 relative" />
                      {item.extra && <div className="absolute text-[8px] md:text-[10px] font-black bg-indigo-600 rounded-full w-3 h-3 md:w-4 md:h-4 flex items-center justify-center border border-indigo-900 translate-x-3 translate-y-3">x</div>}
                    </div>
                    <div>
                        <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2 text-indigo-100 group-hover:text-white transition-colors">{item.title}</h3>
                        <p className="text-indigo-200/70 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}