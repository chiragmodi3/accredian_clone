import React from 'react';
import { Lightbulb, Users, RefreshCcw, Globe, MoveDiagonal, Target, Box } from 'lucide-react';

export default function Edge() {
  const edgeData = [
    { icon: Lightbulb, title: "Tailored Solutions", desc: "Programs customized to your organization's goals.", color: "from-teal-400 to-emerald-500", pos: "bottom" },
    { icon: Users, title: "Expert Guidance", desc: "Learn from industry leaders with real-world success.", color: "from-emerald-500 to-teal-600", pos: "top" },
    { icon: RefreshCcw, title: "Innovative Framework", desc: "Proprietary methods for impactful results.", color: "from-teal-600 to-emerald-600", pos: "bottom" },
    { icon: Globe, title: "Advanced Technology", desc: "State-of-the-art LMS for seamless learning.", color: "from-emerald-600 to-teal-700", pos: "top" },
    { icon: MoveDiagonal, title: "Diverse Offerings", desc: "Courses across industries, skill levels, and fields.", color: "from-teal-700 to-indigo-500", pos: "bottom" },
    { icon: Target, title: "Proven Impact", desc: "Trusted by leading organizations for ROI.", color: "from-indigo-500 to-violet-500", pos: "top" },
    { icon: Box, title: "Flexible Delivery", desc: "Online and offline options tailored to needs.", color: "from-violet-500 to-purple-600", pos: "bottom" }
  ];

  return (
    <section id="edge" className="pt-16 pb-12 md:pt-24 md:pb-12 bg-slate-900 overflow-hidden border-t-8 border-emerald-500">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-black text-white">The <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Accredian Edge</span></h2>
        <p className="text-xs md:text-sm text-slate-400 mt-2 md:mt-3 mb-12 md:mb-28 font-medium tracking-wide uppercase">Key Aspects of Our Strategic Training</p>

        <div className="hidden md:flex relative w-full max-w-5xl mx-auto items-center justify-center">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-slate-800 via-emerald-500 to-slate-800 z-0 transform -translate-y-1/2 opacity-50 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
          
          <div className="flex flex-row w-full justify-between items-center relative z-10 space-y-0">
            {edgeData.map((node, i) => (
              <div key={i} className="flex flex-col items-center w-1/7 relative group cursor-default">
                {node.pos === "bottom" && (
                  <div className="absolute bottom-full mb-6 text-center w-40 opacity-70 group-hover:opacity-100 transition-opacity duration-300 group-hover:-translate-y-1">
                    <h4 className="font-bold text-sm text-slate-200">{node.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{node.desc}</p>
                  </div>
                )}
                
                <div className="w-16 h-16 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm bg-slate-800 shadow-2xl flex items-center justify-center border border-slate-700 group-hover:border-emerald-400 transition-all duration-300 z-10 relative group-hover:rotate-12 group-hover:scale-110">
                  <div className={`w-12 h-12 rounded-tl-lg rounded-br-lg rounded-tr-sm rounded-bl-sm bg-gradient-to-br ${node.color} flex items-center justify-center text-white shadow-inner`}>
                    <node.icon className="w-6 h-6 group-hover:-rotate-12 transition-transform duration-300" />
                  </div>
                  <div className={`absolute w-[2px] h-6 bg-slate-700 group-hover:bg-emerald-500 transition-colors ${node.pos === "bottom" ? "bottom-full" : "top-full"}`}></div>
                </div>

                {node.pos === "top" && (
                  <div className="absolute top-full mt-6 text-center w-40 opacity-70 group-hover:opacity-100 transition-opacity duration-300 group-hover:translate-y-1">
                    <h4 className="font-bold text-sm text-slate-200">{node.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{node.desc}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="md:hidden flex flex-col space-y-6 relative before:absolute before:inset-0 before:ml-8 before:-translate-x-px before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:to-indigo-500">
           {edgeData.map((node, i) => (
              <div key={i} className="relative flex items-center">
                 <div className="z-10 flex items-center justify-center w-16 h-16 bg-slate-800 border-2 border-slate-700 rounded-full shrink-0 mr-6 shadow-xl">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${node.color} flex items-center justify-center text-white`}>
                      <node.icon className="w-5 h-5" />
                    </div>
                 </div>
                 <div className="text-left flex-1 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <h4 className="font-bold text-sm text-slate-200 mb-1">{node.title}</h4>
                    <p className="text-xs text-slate-400">{node.desc}</p>
                 </div>
              </div>
           ))}
        </div>
        <div className="hidden md:block h-24"></div>
      </div>
    </section>
  );
}