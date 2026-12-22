import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export default function CategoriesSection({ onSelectCategory, onViewAll }) {
  return (
    <section className="py-14 sm:py-18 bg-[#F8F5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Curated Plans</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202522] tracking-tight mt-1">
              Shop by Category
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B77A43] hover:text-[#9E6330] transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Categories Grid (8 items matching mockup) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group flex flex-col items-center text-center bg-white rounded-xl p-3 border border-[#E8E2D5] shadow-xs hover:shadow-md hover:border-[#B77A43]/50 transition-all duration-200"
            >
              {/* Category Thumbnail Image */}
              <div className="w-full aspect-square rounded-lg overflow-hidden bg-neutral-100 mb-2.5 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
              </div>

              {/* Title & Plan Count */}
              <span className="text-xs font-bold text-[#202522] group-hover:text-[#B77A43] transition-colors leading-tight line-clamp-2">
                {cat.name}
              </span>
              <span className="text-[10px] text-[#8C8375] mt-1 font-medium">
                {cat.count}+ Plans
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
