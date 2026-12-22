import React from 'react';
import { ArrowRight, Sparkles, Download, Layers } from 'lucide-react';
import ProductCard from './ProductCard';

export default function BestSellingSection({ 
  products, 
  onQuickView, 
  onViewAll, 
  customUrls = {} 
}) {
  // Grab the 4 main bestsellers
  const bestsellers = products.filter(p => p.isBestseller && !p.isBundle).slice(0, 4);
  const megaBundle = products.find(p => p.isBundle) || products[4];

  const handleBundleClick = () => {
    const url = customUrls[megaBundle?.id] || megaBundle?.purchaseUrl || megaBundle?.gumroadUrl || '#';
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onQuickView(megaBundle);
    }
  };

  return (
    <section className="py-14 sm:py-18 bg-[#FFFFFF] border-b border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Proven Favorites</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202522] tracking-tight mt-1">
              Best Selling Plans
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B77A43] hover:text-[#9E6330] transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Grid Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              customUrl={customUrls[product.id]}
            />
          ))}
        </div>

        {/* Featured Mega Bundle Card */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#202522] via-[#2A312D] to-[#1E2320] text-white p-6 sm:p-10 shadow-xl border border-[#3A433D]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Bundle Details */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B77A43]/20 border border-[#B77A43]/40 text-[#D89F67] text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#B77A43]" />
                <span>★ Mega Bundle Deal</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                The Ultimate Woodworking Collection
              </h3>

              <p className="text-[#C5BEB3] text-sm sm:text-base max-w-2xl leading-relaxed">
                Get instant lifetime download access to <strong>1,000+ premium woodworking plans</strong> in one massive bundle. Outdoor furniture, sheds, tables, workshop storage, cutting boards & more.
              </p>

              {/* Price & CTA Button */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">$49.00</span>
                  <span className="text-sm text-neutral-400 line-through">$199.00</span>
                  <span className="bg-[#B77A43] text-white text-[11px] font-bold px-2 py-0.5 rounded">
                    Save 75%
                  </span>
                </div>

                <button
                  onClick={handleBundleClick}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold text-sm shadow-md transition-all active:scale-95 group"
                >
                  <span>Get the Bundle Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onQuickView(megaBundle)}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/20 transition-colors"
                >
                  <span>Preview What's Included</span>
                </button>
              </div>

              {/* Micro Perks */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#A8A196] pt-1">
                <span className="flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-[#B77A43]" />
                  Instant Direct Download
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#B77A43]" />
                  PDF + 3D CAD Files
                </span>
                <span>• Lifetime Updates Included</span>
              </div>
            </div>

            {/* Visual Badge / Preview */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#B77A43] to-[#8C5523] p-1 shadow-2xl flex items-center justify-center text-center">
                  <div className="w-full h-full rounded-full border-2 border-white/30 flex flex-col items-center justify-center p-3 bg-[#202522]">
                    <span className="text-3xl sm:text-4xl font-black text-[#D89F67] tracking-tight">1,000+</span>
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">Full Plans</span>
                    <span className="text-[10px] text-emerald-400 mt-1 font-semibold">Instant Access</span>
                  </div>
                </div>

                <div className="absolute -bottom-2 -left-4 bg-white/95 text-[#202522] text-[11px] font-bold py-1 px-3 rounded-lg shadow-md border border-[#D9D1C1]">
                  Best Value Guaranteed
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
