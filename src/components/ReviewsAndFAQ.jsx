import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Star, ArrowRight, Quote } from 'lucide-react';
import { REVIEWS, FAQS } from '../data/reviewsAndFaq';

export default function ReviewsAndFAQ({ onViewAllFaqs }) {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  return (
    <section className="py-14 sm:py-18 bg-[#FFFFFF] border-b border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: What Our Customers Say */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Real Feedback</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202522] tracking-tight mt-1">
                What Our Customers Say
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REVIEWS.slice(0, 4).map((review) => (
                <div 
                  key={review.id}
                  className="bg-[#FAF7F2] rounded-xl p-5 border border-[#E8E2D5] flex flex-col justify-between hover:border-[#B77A43]/50 transition-colors"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex text-[#B77A43] mb-2.5">
                      {Array.from({ length: review.stars }).map((_, i) => (
                        <span key={i} className="text-sm">★</span>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-xs sm:text-sm text-[#474034] italic leading-relaxed mb-4">
                      "{review.quote}"
                    </p>
                  </div>

                  {/* Customer Info */}
                  <div className="flex items-center gap-3 pt-3 border-t border-[#E8E2D5]/70">
                    <img 
                      src={review.avatar} 
                      alt={review.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#D9D1C1]"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-[#202522]">{review.name}</h4>
                      <p className="text-[11px] text-[#B77A43] font-medium">{review.productName}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Got Questions?</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202522] tracking-tight mt-1">
                  FAQ
                </h2>
              </div>

              <button
                onClick={onViewAllFaqs}
                className="group inline-flex items-center gap-1 text-xs font-bold text-[#B77A43] hover:text-[#9E6330]"
              >
                <span>View All FAQs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="space-y-3">
              {FAQS.slice(0, 5).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#E8E2D5] rounded-xl overflow-hidden bg-white transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left px-4 py-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-[#202522] hover:bg-[#FAF8F5] transition-colors"
                    >
                      <span className="pr-2">{faq.q}</span>
                      <span className="text-[#B77A43] text-lg font-bold shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-[#5E574B] leading-relaxed border-t border-[#F2EDE2] bg-[#FAF8F5]/60 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
