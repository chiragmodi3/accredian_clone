"use client";
import React from 'react';
import { MessageSquare, ChevronRight } from 'lucide-react';

export default function CTA({ setIsModalOpen }) {
  return (
    <section className="bg-white py-4 md:py-10 pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 rounded-2xl md:rounded-[2rem] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl relative overflow-hidden group">
          
          <div className="absolute inset-0 bg-slate-900 opacity-10 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

          <div className="flex flex-col md:flex-row items-center text-center md:text-left space-y-6 md:space-y-0 md:space-x-8 z-10 relative mb-8 md:mb-0">
            <div className="bg-white/10 p-4 md:p-5 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl group-hover:rotate-6 transition-transform duration-500">
              <div className="bg-white text-indigo-600 w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center shadow-lg">
                <MessageSquare className="w-6 h-6 md:w-7 md:h-7" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl md:text-4xl font-serif font-black leading-tight drop-shadow-md">
                Want to Learn More About <br className="hidden md:block" />
                Our Training Solutions?
              </h2>
              <p className="text-emerald-50 text-[10px] md:text-sm font-bold tracking-[0.2em] uppercase opacity-90">
                Get Expert Guidance for Your Enterprise's Success!
              </p>
            </div>
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="z-10 relative w-full md:w-auto bg-slate-950 text-white hover:bg-white hover:text-slate-900 font-black py-4 px-10 rounded-xl md:rounded-none transition-all duration-500 shadow-2xl flex items-center justify-center shrink-0 uppercase tracking-widest text-xs md:text-sm group/btn border border-white/10"
          >
            Contact Us
            <ChevronRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}