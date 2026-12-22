import React, { useState } from 'react';
import { 
  X, Star, ExternalLink, Download, Ruler, Clock, 
  DollarSign, Wrench, PackageCheck, Copy, Check, FileText, Layers, ShieldCheck 
} from 'lucide-react';

export default function ProductDetailModal({ 
  product, 
  onClose, 
  customUrl 
}) {
  const [activeImageTab, setActiveImageTab] = useState('photo'); // 'photo' | 'blueprint'
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const redirectLink = customUrl || product.purchaseUrl || product.gumroadUrl || '#';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(redirectLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCheckoutRedirect = () => {
    if (redirectLink && redirectLink !== '#') {
      window.open(redirectLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      {/* Modal Dialog */}
      <div className="bg-[#FFFFFF] rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#D9D1C1] relative text-[#292721]">
        
        {/* Sticky Close Header */}
        <div className="sticky top-0 right-0 z-20 flex justify-between items-center px-6 py-4 bg-white/95 backdrop-blur-md border-b border-[#E8E2D5]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">
              {product.categoryName || 'Woodworking Blueprint'}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="text-xs bg-[#FAF2E6] text-[#73522C] font-semibold px-2 py-0.5 rounded border border-[#EADBCA]">
              {product.difficulty} Level
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Top Grid: Images + Quick Purchase Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Visual Media Column (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              
              {/* Tab Selector: Finished Photo vs Blueprint Drawings */}
              <div className="flex gap-2 p-1 bg-[#F5F0E7] rounded-lg text-xs font-semibold">
                <button
                  onClick={() => setActiveImageTab('photo')}
                  className={`flex-1 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 ${
                    activeImageTab === 'photo' 
                      ? 'bg-white text-[#202522] shadow-xs' 
                      : 'text-[#6B6355] hover:text-[#202522]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-[#B77A43]" />
                  <span>Finished Project</span>
                </button>

                <button
                  onClick={() => setActiveImageTab('blueprint')}
                  className={`flex-1 py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5 ${
                    activeImageTab === 'blueprint' 
                      ? 'bg-white text-[#202522] shadow-xs' 
                      : 'text-[#6B6355] hover:text-[#202522]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-[#B77A43]" />
                  <span>Blueprint Preview</span>
                </button>
              </div>

              {/* Main Image Display */}
              <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-neutral-900 border border-[#E8E2D5] shadow-xs group">
                <img
                  src={activeImageTab === 'photo' ? product.image : (product.blueprintImage || product.image)}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white text-[11px] font-medium px-3 py-1 rounded-md">
                  {activeImageTab === 'photo' ? 'Finished Build Example' : 'Technical CAD & Cut Layout Preview'}
                </div>
              </div>

              {/* Quick Specs Cards */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs">
                <div className="bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E8E2D5]">
                  <Clock className="w-4 h-4 mx-auto text-[#B77A43] mb-1" />
                  <span className="block text-[10px] text-[#8C8375] uppercase font-bold">Build Time</span>
                  <span className="font-bold text-[#202522]">{product.timeToBuild || '1-2 Days'}</span>
                </div>

                <div className="bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E8E2D5]">
                  <DollarSign className="w-4 h-4 mx-auto text-[#B77A43] mb-1" />
                  <span className="block text-[10px] text-[#8C8375] uppercase font-bold">Materials Cost</span>
                  <span className="font-bold text-[#202522]">{product.estimatedCost || '$40 - $90'}</span>
                </div>

                <div className="bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E8E2D5]">
                  <Ruler className="w-4 h-4 mx-auto text-[#B77A43] mb-1" />
                  <span className="block text-[10px] text-[#8C8375] uppercase font-bold">Skill Level</span>
                  <span className="font-bold text-[#202522]">{product.difficulty}</span>
                </div>
              </div>

            </div>

            {/* Product Purchase Box (5 Cols) */}
            <div className="lg:col-span-5 space-y-5 bg-[#FAF7F2] p-6 rounded-2xl border border-[#E8E2D5]">
              
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#202522] leading-snug">
                  {product.title}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-[#B77A43]">
                    {'★★★★★'.split('').map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#202522]">{product.rating}</span>
                  <span className="text-xs text-[#7A7265]">({product.reviewsCount?.toLocaleString() || 1} reviews)</span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-4 bg-white rounded-xl border border-[#E8E2D5] flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-black text-[#202522]">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="ml-2 text-sm text-[#9C9485] line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded border border-emerald-200">
                  Instant Download
                </span>
              </div>

              {/* Short summary */}
              <p className="text-xs sm:text-sm text-[#524B40] leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Dimensions Tag */}
              {product.dimensions && (
                <div className="text-xs bg-white p-3 rounded-lg border border-[#E8E2D5] space-y-0.5">
                  <span className="font-bold text-[#202522] block">Finished Dimensions:</span>
                  <span className="text-[#6B6355]">{product.dimensions}</span>
                </div>
              )}

              {/* MAIN CTA BUTTON */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={handleCheckoutRedirect}
                  className="w-full py-4 px-6 rounded-xl bg-[#B77A43] hover:bg-[#9E6330] text-white font-extrabold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 active:scale-98 group"
                >
                  <Download className="w-5 h-5" />
                  <span>Get Instant Download - ${product.price.toFixed(2)}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <p className="text-[11px] text-center text-[#7A7265] flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Instant access to PDF Blueprints & Cutting Lists</span>
                </p>
              </div>

              {/* Copy Direct Link Action */}
              <div className="pt-2 border-t border-[#E8E2D5] flex items-center justify-between text-xs text-[#7A7265]">
                <span className="truncate max-w-[200px]" title={redirectLink}>
                  Direct Link: {redirectLink}
                </span>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1 text-[#B77A43] font-semibold hover:underline shrink-0 ml-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>

          {/* Bottom Tabs / Details: What's Included, Materials, Tools, Description */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E8E2D5]">
            
            {/* Box 1: Digital Package Contents */}
            <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E8E2D5]">
              <div className="flex items-center gap-2 mb-3">
                <PackageCheck className="w-5 h-5 text-[#B77A43]" />
                <h4 className="font-bold text-sm text-[#202522]">What's in the Download</h4>
              </div>
              <ul className="space-y-2 text-xs text-[#524B40]">
                {product.digitalContents?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#B77A43] font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 2: Materials List */}
            <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E8E2D5]">
              <div className="flex items-center gap-2 mb-3">
                <Ruler className="w-5 h-5 text-[#B77A43]" />
                <h4 className="font-bold text-sm text-[#202522]">Materials & Lumber</h4>
              </div>
              <ul className="space-y-2 text-xs text-[#524B40]">
                {product.materials?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#B77A43] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 3: Tools Required */}
            <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E8E2D5]">
              <div className="flex items-center gap-2 mb-3">
                <Wrench className="w-5 h-5 text-[#B77A43]" />
                <h4 className="font-bold text-sm text-[#202522]">Tools Needed</h4>
              </div>
              <ul className="space-y-2 text-xs text-[#524B40]">
                {product.tools?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#B77A43] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Full Description text */}
          <div className="pt-2">
            <h4 className="font-bold text-sm sm:text-base text-[#202522] mb-2">Project Overview</h4>
            <p className="text-xs sm:text-sm text-[#524B40] leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
