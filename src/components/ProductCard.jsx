import React from 'react';
import { Star, Download, ExternalLink, Eye, ArrowRight } from 'lucide-react';

export default function ProductCard({ 
  product, 
  onQuickView, 
  customUrl 
}) {
  // Use the custom destination link set by admin on upload
  const redirectLink = customUrl || product.purchaseUrl || product.gumroadUrl || '#';

  const handleThumbnailClick = () => {
    if (redirectLink && redirectLink !== '#') {
      window.open(redirectLink, '_blank', 'noopener,noreferrer');
    } else {
      onQuickView(product);
    }
  };

  const handleBuyClick = (e) => {
    e.stopPropagation();
    if (redirectLink && redirectLink !== '#') {
      window.open(redirectLink, '_blank', 'noopener,noreferrer');
    } else {
      onQuickView(product);
    }
  };

  const handleQuickViewClick = (e) => {
    e.stopPropagation();
    onQuickView(product);
  };

  return (
    <div className="group bg-white rounded-xl border border-[#E8E2D5] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      
      {/* Thumbnail Container */}
      <div 
        className="relative aspect-4/3 overflow-hidden bg-[#F5F0E7] cursor-pointer" 
        onClick={handleThumbnailClick}
        title="Click to view & download plan"
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start">
          {product.isBestseller && (
            <span className="bg-[#B77A43] text-white text-[11px] font-bold px-2.5 py-0.5 rounded shadow-sm">
              Bestseller
            </span>
          )}
          {product.isBundle && (
            <span className="bg-[#202522] text-[#F5F0E7] text-[10px] font-bold px-2 py-0.5 rounded">
              Mega Bundle
            </span>
          )}
        </div>

        {/* Difficulty Tag */}
        <div className="absolute top-2.5 right-2.5">
          <span className="bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded">
            {product.difficulty}
          </span>
        </div>

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={handleQuickViewClick}
            className="px-3 py-1.5 bg-white/95 text-[#202522] text-xs font-semibold rounded-md shadow-md hover:bg-white flex items-center gap-1.5 transition-transform active:scale-95"
            title="Preview Blueprints & Specs"
          >
            <Eye className="w-3.5 h-3.5 text-[#B77A43]" />
            <span>Quick Specs</span>
          </button>
          
          <button
            onClick={handleBuyClick}
            className="px-3 py-1.5 bg-[#B77A43] text-white text-xs font-semibold rounded-md shadow-md hover:bg-[#9E6330] flex items-center gap-1.5 transition-transform active:scale-95"
            title="Get instant access to this digital plan"
          >
            <span>Get Plan</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-4 flex flex-col grow justify-between">
        
        <div>
          {/* Title */}
          <h3 
            onClick={handleThumbnailClick}
            className="font-bold text-sm sm:text-base text-[#202522] hover:text-[#B77A43] transition-colors cursor-pointer line-clamp-1 mb-1.5"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-1.5 text-xs text-[#7A7265] mb-3">
            <span className="text-[#B77A43] font-bold flex items-center">
              ★ {product.rating}
            </span>
            <span>({product.reviewsCount?.toLocaleString() || 1})</span>
            <span className="text-neutral-300">•</span>
            <span className="text-[11px] text-emerald-700 font-medium">Instant PDF</span>
          </div>
        </div>

        {/* Price & Action Button Row */}
        <div className="pt-2 border-t border-[#F2EDE2] flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-extrabold text-[#202522]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#9E9586] line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Direct Buy / Download Button */}
          <button
            onClick={handleBuyClick}
            className="px-3 py-1.5 rounded-lg bg-[#B77A43] hover:bg-[#9E6330] text-white text-xs font-bold flex items-center gap-1 shadow-xs hover:shadow transition-all active:scale-90"
            title="Download plan instantly"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Get Plan</span>
          </button>
        </div>

      </div>

    </div>
  );
}
