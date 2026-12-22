import React from 'react';
import { Download, Ruler, ShieldCheck, Headphones } from 'lucide-react';

export default function TrustBar() {
  const items = [
    {
      icon: Download,
      title: 'Instant Download',
      desc: 'Get your plans right after purchase.'
    },
    {
      icon: Ruler,
      title: 'Detailed Plans',
      desc: 'Clear drawings, dimensions & lists.'
    },
    {
      icon: ShieldCheck,
      title: 'Secure Checkout',
      desc: 'Your payment is safe and encrypted.'
    },
    {
      icon: Headphones,
      title: 'Dedicated Support',
      desc: "Got questions? We're here to help."
    }
  ];

  return (
    <div className="bg-[#FFFFFF] border-b border-[#E8E2D5] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF7F2] transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-[#FAF2E6] border border-[#EADBCA] flex items-center justify-center shrink-0 text-[#B77A43]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#202522]">{item.title}</h3>
                  <p className="text-xs text-[#6B6355] mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
