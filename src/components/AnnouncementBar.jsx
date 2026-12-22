import React from 'react';
import { Download, CheckCircle, ShieldCheck, Star } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#202522] text-[#F5F0E7] text-xs sm:text-sm py-2 px-4 border-b border-[#2e3531]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center flex-wrap justify-center gap-3 text-xs tracking-wide text-[#E8E2D5]">
          <span className="flex items-center gap-1.5 font-medium">
            <Download className="w-3.5 h-3.5 text-[#B77A43]" />
            Instant Digital Download
          </span>
          <span className="hidden md:inline text-neutral-500">•</span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-[#B77A43]" />
            Detailed Step-by-Step Plans
          </span>
          <span className="hidden md:inline text-neutral-500">•</span>
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B77A43]" />
            Build With Confidence
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#E8E2D5]">
          <div className="flex text-[#B77A43]">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="text-sm leading-none">★</span>
            ))}
          </div>
          <span className="font-semibold text-white">4.8/5</span>
          <span className="text-neutral-400">from 12,000+ Woodworkers</span>
        </div>
      </div>
    </div>
  );
}
