import React from 'react';
import { ShoppingCart, CreditCard, Download, Hammer, CheckCircle2, ArrowRight } from 'lucide-react';

export default function HowItWorksAndWhyChooseUs() {
  const steps = [
    {
      num: '1',
      title: 'Choose Your Plan',
      desc: 'Find the project you want to build from our catalog.',
      icon: ShoppingCart
    },
    {
      num: '2',
      title: 'Purchase Securely',
      desc: 'Complete your order safely and easily through verified checkout.',
      icon: CreditCard
    },
    {
      num: '3',
      title: 'Download Instantly',
      desc: 'Get your PDF files & cut lists right after payment.',
      icon: Download
    },
    {
      num: '4',
      title: 'Start Building',
      desc: 'Follow the plans and bring your project to life.',
      icon: Hammer
    }
  ];

  const whyChooseUsPoints = [
    'Detailed, easy-to-follow drawings & 3D diagrams',
    'Complete materials & cutting lists that minimize waste',
    'Step-by-step assembly instructions for flawless results',
    'Plans engineered for all skill levels (Beginner to Pro)',
    'Instant digital access on phone, tablet or printout'
  ];

  return (
    <section className="py-14 sm:py-18 bg-[#F8F5EE] border-b border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: How It Works (4 Steps) */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Simple 4-Step Process</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202522] tracking-tight mt-1">
                How It Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div 
                    key={idx}
                    className="bg-white rounded-xl p-5 border border-[#E8E2D5] shadow-xs hover:border-[#B77A43] transition-colors relative"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center font-bold">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-[#B77A43]/50 bg-[#F5F0E7] px-2 py-0.5 rounded">
                        STEP {step.num}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base text-[#202522] mb-1">
                      {step.num}. {step.title}
                    </h3>
                    <p className="text-xs text-[#6B6355] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Why Choose Us? */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Quality & Precision</span>
            <h2 className="text-2xl font-extrabold text-[#202522] tracking-tight mt-1 mb-6">
              Why Choose Us?
            </h2>

            <ul className="space-y-4">
              {whyChooseUsPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B77A43]" />
                  </div>
                  <span className="text-sm font-medium text-[#403B31] leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#F2EDE2] flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#202522]">100% Digital Delivery</p>
                <p className="text-[11px] text-[#7A7265]">No shipping fees or long wait times</p>
              </div>
              <div className="flex text-[#B77A43]">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="text-sm">★</span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
