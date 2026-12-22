import React from 'react';
import { X, ShoppingCart, CreditCard, Download, Hammer, CheckCircle2, ArrowRight } from 'lucide-react';

export default function HowItWorksModal({ onClose, onShopPlans }) {
  const steps = [
    {
      num: 1,
      title: 'Choose Your Woodworking Plan',
      desc: 'Browse our collection of precision blueprints for outdoor furniture, tables, sheds, bed frames, and home decor. Check the finished dimensions and lumber list.',
      icon: ShoppingCart
    },
    {
      num: 2,
      title: 'Fast & Secure Gumroad Checkout',
      desc: 'Click on any product thumbnail or "Buy" button. Complete payment in seconds using Credit/Debit Card, PayPal, or Apple Pay with bank-grade encryption.',
      icon: CreditCard
    },
    {
      num: 3,
      title: 'Instant Automatic Download',
      desc: 'Right after payment, your browser redirects to your private download screen. You also get an automated email with permanent re-download links.',
      icon: Download
    },
    {
      num: 4,
      title: 'Head to the Workshop & Build',
      desc: 'Take the printable shopping list to your local home improvement center, follow the step-by-step 3D cut diagrams, and build with total precision!',
      icon: Hammer
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D9D1C1]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E8E2D5] bg-[#FAF8F5]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Step-by-Step Overview</span>
            <h3 className="font-extrabold text-lg text-[#202522]">How TimberPlanStudio Works</h3>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Steps */}
        <div className="p-6 space-y-4">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className="flex gap-4 p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8E2D5]">
                <div className="w-10 h-10 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center shrink-0 font-extrabold text-sm">
                  {s.num}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#202522] mb-1">{s.title}</h4>
                  <p className="text-xs text-[#5C5447] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF8F5] border-t border-[#E8E2D5] flex items-center justify-between">
          <span className="text-xs text-[#7A7265]">No physical shipping • 100% Digital Download</span>
          <button
            onClick={() => {
              onClose();
              onShopPlans();
            }}
            className="px-5 py-2.5 bg-[#B77A43] hover:bg-[#9E6330] text-white text-xs font-bold rounded-lg shadow flex items-center gap-1.5 active:scale-95"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
