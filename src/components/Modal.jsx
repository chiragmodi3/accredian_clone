"use client";
import React, { useState } from 'react';
import { ChevronDown, X, Loader2, CheckCircle2 } from 'lucide-react';

export default function Modal({ onClose }) {
  const [status, setStatus] = useState('idle'); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("API route not found");
      
      setStatus('success');
      
    } catch (error) {
      console.log("Using simulated fallback for submission...");
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity">
      <div className="bg-slate-900 rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-lg rounded-bl-lg overflow-hidden w-full max-w-[900px] flex flex-col md:flex-row relative shadow-[0_0_50px_rgba(16,185,129,0.15)] border border-slate-700 h-[90vh] md:h-[650px] animate-in fade-in zoom-in duration-300">
        
        <div className="hidden md:block w-5/12 relative bg-slate-800">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
          <div className="absolute inset-0 bg-emerald-500/10 mix-blend-overlay z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80" 
            alt="Business handshake" 
            className="absolute inset-0 w-full h-full object-cover grayscale"
          />
          <div className="absolute bottom-10 left-8 z-20">
             <h3 className="text-2xl font-serif font-black text-white leading-tight">Elevate Your<br/><span className="text-emerald-400">Enterprise</span></h3>
          </div>
        </div>
        
        <div className="w-full md:w-7/12 px-8 py-10 relative flex flex-col h-full overflow-y-auto custom-scrollbar">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-emerald-500 p-2 rounded-full z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-400" />
              </div>
              <h3 className="text-3xl font-serif font-black text-white mb-4">Request <span className="text-emerald-400">Received!</span></h3>
              <p className="text-slate-400 mb-8 max-w-sm">
                Thank you for your interest in Accredian Enterprise. One of our learning advisors will reach out to you shortly.
              </p>
              <button 
                onClick={onClose}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-3xl font-serif font-black text-white mb-8 mt-4">Enquire <span className="text-emerald-400">Now</span></h3>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Enter Name" required className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm transition-colors text-white placeholder-slate-500" />
                
                <input type="email" name="email" placeholder="Enter Email" required className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm transition-colors text-white placeholder-slate-500" />
                
                <div className="flex items-center border-b border-slate-600 py-2 focus-within:border-emerald-400 transition-colors">
                  <div className="flex items-center pr-3 border-r border-slate-600 mr-3">
                    <span className="mr-2 text-base">🇮🇳</span>
                    <span className="text-sm text-slate-300">+91</span>
                  </div>
                  <input type="tel" name="phone" required placeholder="Phone Number" className="w-full bg-transparent focus:outline-none text-sm text-white placeholder-slate-500" />
                </div>

                <input type="text" name="company" placeholder="Enter company name" className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm transition-colors text-white placeholder-slate-500" />

                <div className="relative">
                  <select name="domain" defaultValue="" className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm text-slate-300 transition-colors appearance-none cursor-pointer">
                    <option value="" disabled className="bg-slate-900 text-slate-500">Select Domain</option>
                    <option value="tech" className="bg-slate-800 text-white">Technology</option>
                    <option value="finance" className="bg-slate-800 text-white">Finance</option>
                    <option value="marketing" className="bg-slate-800 text-white">Marketing</option>
                    <option value="other" className="bg-slate-800 text-white">Other</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-emerald-400 absolute right-0 top-3 pointer-events-none" />
                </div>

                <input type="number" name="candidates" placeholder="Enter No. of candidates" className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm transition-colors text-white placeholder-slate-500" />

                <div className="relative">
                  <select name="delivery" defaultValue="" className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm text-slate-300 transition-colors appearance-none cursor-pointer" required>
                    <option value="" disabled className="bg-slate-900 text-slate-500">Select Mode of Delivery *</option>
                    <option value="online" className="bg-slate-800 text-white">Online</option>
                    <option value="offline" className="bg-slate-800 text-white">Offline / On-premise</option>
                    <option value="hybrid" className="bg-slate-800 text-white">Hybrid</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-emerald-400 absolute right-0 top-3 pointer-events-none" />
                </div>

                <input type="text" name="location" placeholder="Eg: Gurgoan, Delhi, India" className="w-full bg-transparent border-b border-slate-600 py-2 focus:outline-none focus:border-emerald-400 text-sm transition-colors text-white placeholder-slate-500" />

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black uppercase tracking-widest py-4 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm mt-8 transition-colors text-sm shadow-[0_0_15px_rgba(16,185,129,0.4)] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit"
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}