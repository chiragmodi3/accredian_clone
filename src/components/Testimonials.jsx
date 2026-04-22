import React from 'react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-black text-slate-900">Testimonials from <span className="text-emerald-600">Our Partners</span></h2>
          <p className="text-slate-500 mt-3 mb-16 font-medium uppercase tracking-widest text-sm">What Our Clients Are Saying</p>

          <div className="flex flex-col md:flex-row gap-10 justify-center">
            
            <div className="bg-slate-50 border-t-4 border-red-600 rounded-br-[4rem] p-12 text-left md:w-1/2 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative">
                <span className="absolute top-8 right-10 text-8xl font-serif text-slate-200 leading-none">"</span>
                <div className="relative z-10">
                  <div className="mb-8">
                    <span className="text-4xl font-black text-red-600 tracking-tighter">ADP</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed md:text-lg font-serif italic font-medium">
                    "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process."
                  </p>
                </div>
            </div>

            <div className="bg-slate-50 border-t-4 border-[#00a3e0] rounded-tl-[4rem] p-12 text-left md:w-1/2 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative">
                <span className="absolute top-8 right-10 text-8xl font-serif text-slate-200 leading-none">"</span>
                <div className="relative z-10">
                  <div className="mb-8">
                    <div className="w-14 h-14 rounded-full border-4 border-[#00a3e0] flex items-center justify-center relative bg-white overflow-hidden text-[11px] font-black text-[#00a3e0]">BAYER</div>
                  </div>
                  <p className="text-slate-700 leading-relaxed md:text-lg font-serif italic font-medium">
                    "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way."
                  </p>
                </div>
            </div>
          </div>

          <div className="flex justify-center items-center space-x-3 mt-12">
            <div className="w-8 h-1 rounded-full bg-emerald-600 transition-all"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300 hover:bg-emerald-400 cursor-pointer transition-all"></div>
            <div className="w-2 h-2 rounded-full bg-slate-300 hover:bg-emerald-400 cursor-pointer transition-all"></div>
          </div>
      </div>
    </section>
  );
}