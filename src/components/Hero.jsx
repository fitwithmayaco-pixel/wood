import React from 'react';
import { ArrowRight, Play, CheckCircle2, Star, Sparkles } from 'lucide-react';

export default function Hero({ onExploreClick, onHowItWorksClick }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F5F0E7] to-[#EFE8DA] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#E5DECE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Headlines & Call to Action */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EADCC8] text-[#73522C] text-xs font-semibold tracking-wide border border-[#D9C4A8]">
              <Star className="w-3.5 h-3.5 fill-[#B77A43] text-[#B77A43]" />
              <span>Premium Woodworking Plans</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#202522] leading-[1.12]">
              Build Something <br />
              <span className="text-[#B77A43] drop-shadow-xs">Amazing.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#524B40] max-w-xl font-normal leading-relaxed">
              Professional, easy-to-follow woodworking plans for furniture, outdoor projects, sheds, and DIY home decor. Designed for every skill level with full cut lists and 3D diagrams.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#B77A43] hover:bg-[#9E6330] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 group active:scale-95"
              >
                <span>Explore Woodworking Plans</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onHowItWorksClick}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/90 hover:bg-white text-[#202522] font-semibold text-sm border border-[#D9D1C1] shadow-xs hover:shadow transition-all duration-200"
              >
                <div className="w-6 h-6 rounded-full bg-[#202522] text-[#F5F0E7] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>How It Works</span>
              </button>
            </div>

            {/* Trust Checks */}
            <div className="pt-4 border-t border-[#DFD6C3] flex flex-wrap items-center gap-y-2 gap-x-5 text-xs sm:text-sm font-medium text-[#4A4337]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B77A43]" />
                <span>Instant Download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B77A43]" />
                <span>Detailed Instructions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B77A43]" />
                <span>For All Skill Levels</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Image Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 bg-neutral-900 group">
              <img
                src="/images/hero-workshop.jpg"
                alt="Woodworking workshop with blueprints and Adirondack chair prototype"
                className="w-full h-[360px] sm:h-[420px] lg:h-[460px] object-cover object-center group-hover:scale-102 transition-transform duration-700"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

              {/* Floating Blueprint Badge */}
              <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md text-white px-3.5 py-1.5 rounded-lg border border-white/20 text-xs font-semibold flex items-center gap-2 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Includes 1:1 Printable PDF Blueprints</span>
              </div>

              {/* Floating Bottom Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3.5 sm:p-4 shadow-xl border border-white/40 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B77A43]">Bestselling Design</p>
                  <p className="text-sm font-bold text-[#202522]">Classic Ergonomic Adirondack Chair</p>
                  <p className="text-xs text-[#7A7265]">Complete cuts list & curved back template</p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <span className="text-base font-extrabold text-[#202522]">$9.99</span>
                  <span className="block text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    Instant Download Access
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle decorative glow */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#B77A43]/15 rounded-full blur-3xl pointer-events-none"></div>
          </div>

        </div>

      </div>
    </section>
  );
}
