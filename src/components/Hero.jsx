"use client";
import React from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export default function Hero({ setIsModalOpen }) {
  return (
    <section id="home" className="pt-8 pb-12 md:pt-12 md:pb-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-emerald-300/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-indigo-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-900 rounded-3xl md:rounded-tl-[4rem] md:rounded-br-[4rem] md:rounded-tr-xl md:rounded-bl-xl p-6 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl">
          
          <div className="w-full md:w-1/2 mb-8 md:mb-0 md:order-last relative flex justify-center z-10 group">
             <div className="hidden md:block absolute inset-0 bg-emerald-500 transform translate-x-4 translate-y-4 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-lg rounded-bl-lg -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
             <Image 
              src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" 
              alt="Professionals" 
              width={800}
              height={533}
              priority
              className="w-full h-auto max-w-sm md:max-w-md rounded-2xl md:rounded-tl-[3rem] md:rounded-br-[3rem] md:rounded-tr-lg md:rounded-bl-lg object-cover shadow-xl group-hover:-translate-y-2 transition-transform duration-500 grayscale group-hover:grayscale-0"
            />
          </div>

          <div className="w-full md:w-1/2 z-10 space-y-6 md:space-y-8 md:pr-8 text-center md:text-left flex flex-col items-center md:items-start">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif font-black leading-tight text-white drop-shadow-lg">
              Next-Gen <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 animate-gradient-x">
                Expertise
              </span><br />
              For Your Enterprise
            </h1>
            <p className="text-base md:text-lg text-slate-300 max-w-md font-light md:border-l-4 md:border-emerald-500 md:pl-4">
              Cultivate high-performance teams through expert learning.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-6 pt-2 md:pt-4">
              <div className="flex items-center text-xs md:text-sm font-medium text-slate-200 cursor-default">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 mr-1.5 md:mr-2" />
                Tailored Solutions
              </div>
              <div className="flex items-center text-xs md:text-sm font-medium text-slate-200 cursor-default">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 mr-1.5 md:mr-2" />
                Industry Insights
              </div>
              <div className="flex items-center text-xs md:text-sm font-medium text-slate-200 cursor-default">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-emerald-400 mr-1.5 md:mr-2" />
                Expert Guidance
              </div>
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-8 md:mt-10 w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black py-3 md:py-4 px-8 md:px-10 rounded-xl md:rounded-tl-xl md:rounded-br-xl md:rounded-tr-sm md:rounded-bl-sm transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] md:hover:-translate-y-1 flex items-center justify-center group"
            >
              Enquire Now
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>          
        </div>
      </div>
    </section>
  );
}