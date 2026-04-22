"use client";
import React, { useState, useEffect } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';

export default function FAQ({ setIsModalOpen }) {
  const [activeFaqTab, setActiveFaqTab] = useState('course');
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const response = await fetch('/api/faqs');
        if (!response.ok) throw new Error("API not found");
        const data = await response.json();
        setFaqs(data);
      } catch (error) {
        const mockFaqs = [
          { 
            id: 1, 
            q: "What types of corporate training programs does Accredian offer?", 
            a: "Accredian offers a wide range of corporate training programs customized to meet your enterprise needs, including executive programs, technical upskilling, and leadership development across various domains.",
            category: "course"
          },
          { 
            id: 2, 
            q: "What domain specializations are available?", 
            a: "We cover fields such as Generative AI, Product Management, Tech & Data, Operations, and specific industry labs like Fintech. Our programs are designed to provide specialized knowledge applicable to real-world business challenges.",
            category: "course"
          },
          { 
            id: 3, 
            q: "Is the delivery mode online or offline?", 
            a: "We offer highly flexible delivery modes. Depending on your enterprise requirements, we can conduct sessions 100% online, entirely on-premise (offline), or in a hybrid format.",
            category: "delivery"
          },
          { 
            id: 4, 
            q: "Do you offer post-training support?", 
            a: "Yes, all our enterprise programs come with dedicated post-training support, access to our LMS platform, and periodic review sessions to ensure maximum ROI.",
            category: "misc"
          }
        ];
        
        await new Promise((resolve) => setTimeout(resolve, 500));
        setFaqs(mockFaqs);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  const filteredFaqs = faqs.filter(faq => faq.category === activeFaqTab);

  return (
    <section id="faqs" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 text-center md:text-left">
        <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900 mb-10 md:mb-16 md:border-l-8 md:border-emerald-500 md:pl-6">
          Frequently Asked <span className="text-indigo-600">Questions</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <div className="w-full md:w-1/3 flex flex-row overflow-x-auto md:flex-col gap-2 md:space-y-2 md:border-l-2 border-slate-200 pb-2 md:pb-0 scrollbar-hide">
            {[
              { id: 'course', label: 'About the Course' },
              { id: 'delivery', label: 'About the Delivery' },
              { id: 'misc', label: 'Miscellaneous' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => {
                  setActiveFaqTab(tab.id);
                  setExpandedFaq(0);
                }}
                className={`py-3 md:py-5 px-4 md:px-6 text-center md:text-left font-bold tracking-wide transition-all uppercase text-[10px] md:text-xs min-w-[120px] md:min-w-0 rounded border md:border-0 md:rounded-none shrink-0 ${
                  activeFaqTab === tab.id 
                    ? 'border-emerald-500 bg-white text-slate-900 shadow-sm md:shadow-md md:-ml-[2px] md:border-l-2 md:border-t-0 md:border-r-0 md:border-b-0' 
                    : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full md:w-2/3 text-left min-h-[250px] md:min-h-[300px]">
            {loading ? (
              <div className="flex justify-center items-center h-full">
                <Loader2 className="w-8 h-8 md:w-10 md:h-10 text-emerald-500 animate-spin" />
              </div>
            ) : filteredFaqs.length === 0 ? (
              <p className="text-slate-500 italic flex justify-center items-center h-full text-sm">
                No questions available for this category yet.
              </p>
            ) : (
              filteredFaqs.map((faq) => (
                <div key={faq.id} className="border-b border-slate-300 mb-2">
                  <button 
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? 0 : faq.id)}
                    className="w-full py-4 md:py-6 flex justify-between items-center text-left hover:text-emerald-600 transition-colors focus:outline-none group"
                  >
                    <span className={`font-serif font-bold text-base md:text-xl pr-4 md:pr-8 ${expandedFaq === faq.id ? 'text-emerald-600' : 'text-slate-800'}`}>
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-slate-100 group-hover:bg-emerald-100 transition-colors shrink-0 ${expandedFaq === faq.id ? 'bg-emerald-500 text-white group-hover:bg-emerald-600' : 'text-slate-500'}`}>
                      <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 ${expandedFaq === faq.id ? 'transform rotate-180' : ''}`} />
                    </div>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedFaq === faq.id ? 'max-h-40 opacity-100 mb-4 md:mb-6' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="text-slate-600 text-xs md:text-sm leading-relaxed border-l-2 md:border-l-4 border-indigo-200 pl-3 md:pl-4 font-medium">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-10 md:mt-16 text-center md:text-left md:ml-[33%] md:pl-12">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full md:w-auto bg-slate-900 hover:bg-emerald-600 text-white font-black py-4 px-10 rounded-none transition-colors duration-300 shadow-xl uppercase tracking-widest text-sm"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}