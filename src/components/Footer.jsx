"use client";
import React from 'react';

const FacebookIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export default function Footer({ setIsModalOpen }) {
  return (
    <footer className="bg-[#0a0f16] pt-12 pb-8 md:pt-16 md:pb-10 border-t-2 border-emerald-500/20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6 md:gap-0">
          
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-col cursor-pointer">
              <span className="text-2xl md:text-3xl font-serif font-black text-white tracking-tighter">
                accredian<span className="text-emerald-500">.</span>
              </span>
              <span className="text-[7px] md:text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-[-4px]">
                credentials that matter
              </span>
            </div>
            
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <FacebookIcon className="w-[18px] h-[18px]" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <LinkedinIcon className="w-[18px] h-[18px]" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <TwitterIcon className="w-[18px] h-[18px]" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                <YoutubeIcon className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2.5 w-full md:w-auto mt-4 md:mt-0">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-[#0a0f16] font-black py-2.5 px-10 rounded-sm transition-all text-[11px] uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.2)]"
            >
              Enquire Now
            </button>
            <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center w-full md:text-right">
              Speak with our Advisor
            </span>
          </div>          
        </div>

        <hr className="border-slate-800/60 mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full mb-12">
          <div className="flex flex-col gap-3">
            <h4 className="font-serif font-black text-white text-base mb-1 tracking-tight">Accredian</h4>
            <div className="flex flex-col gap-2.5">
              <a href="#" className="text-xs font-bold text-slate-400 hover:text-emerald-400 transition-all w-fit uppercase tracking-wider">About</a>
              <a href="#" className="text-xs font-bold text-slate-400 hover:text-emerald-400 transition-all w-fit uppercase tracking-wider">Blog</a>
              <a href="#" className="text-xs font-bold text-slate-400 hover:text-emerald-400 transition-all w-fit uppercase tracking-wider">Why Accredian</a>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-black text-white text-base mb-1 tracking-tight">Contact Us</h4>
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-400">
                Email us: <a href="mailto:enterprise@accredian.com" className="text-emerald-400 hover:underline">enterprise@accredian.com</a>
              </p>
              <div className="text-[11px] md:text-xs font-medium text-slate-400 max-w-xs leading-relaxed space-y-1">
                <span className="text-white font-black block text-[10px] uppercase tracking-widest">Office Address:</span>
                4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
              </div>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-slate-900/80">
          <p className="text-[8px] md:text-[9px] text-slate-600 font-black uppercase tracking-[0.25em] leading-loose">
            © {new Date().getFullYear()} Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved.
          </p>
        </div>        
      </div>
    </footer>
  );
}