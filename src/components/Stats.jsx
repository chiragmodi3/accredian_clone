import React from 'react';

export default function Stats() {
  return (
    <section id="stats" className="py-12 md:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900">Our <span className="text-emerald-600">Track Record</span></h2>
        <p className="text-xs md:text-base text-slate-500 mt-2 md:mt-3 mb-10 md:mb-16 font-medium uppercase tracking-wider">The Numbers Behind Our Success</p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8">
          <div className="flex flex-col items-center w-full md:w-1/3 p-6 md:p-8 bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 md:border-b-4 border-emerald-500 group">
            <span className="bg-emerald-100 md:bg-transparent text-emerald-600 md:text-transparent md:bg-clip-text md:bg-gradient-to-r md:from-emerald-600 md:to-teal-400 font-black text-2xl md:text-5xl py-2 px-6 rounded-full md:p-0 md:mb-4 group-hover:scale-110 transition-transform duration-500 mb-3">10K+</span>
            <p className="text-slate-700 font-bold md:max-w-xs text-xs md:text-sm uppercase tracking-wide">Professionals Trained For Exceptional Career Success</p>
          </div>
          
          <div className="flex flex-col items-center w-full md:w-1/3 p-6 md:p-8 bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 md:border-b-4 border-indigo-500 group">
            <span className="bg-indigo-100 md:bg-transparent text-indigo-600 md:text-transparent md:bg-clip-text md:bg-gradient-to-r md:from-indigo-600 md:to-purple-400 font-black text-2xl md:text-5xl py-2 px-6 rounded-full md:p-0 md:mb-4 group-hover:scale-110 transition-transform duration-500 mb-3">200+</span>
            <p className="text-slate-700 font-bold md:max-w-xs text-xs md:text-sm uppercase tracking-wide">Sessions Delivered With Unmatched Learning Excellence</p>
          </div>
          
          <div className="flex flex-col items-center w-full md:w-1/3 p-6 md:p-8 bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 md:border-b-4 border-teal-500 group">
            <span className="bg-teal-100 md:bg-transparent text-teal-600 md:text-transparent md:bg-clip-text md:bg-gradient-to-r md:from-teal-500 md:to-emerald-400 font-black text-2xl md:text-5xl py-2 px-6 rounded-full md:p-0 md:mb-4 group-hover:scale-110 transition-transform duration-500 mb-3">5K+</span>
            <p className="text-slate-700 font-bold md:max-w-xs text-xs md:text-sm uppercase tracking-wide">Active Learners Engaged In Dynamic Courses</p>
          </div>
        </div>
      </div>
    </section>
  );
}