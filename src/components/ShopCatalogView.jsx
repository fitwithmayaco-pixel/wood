import React, { useState, useMemo } from 'react';
import { Filter, Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import ProductCard from './ProductCard';
import { CATEGORIES } from '../data/categories';

export default function ShopCatalogView({ 
  products, 
  onQuickView, 
  selectedCategory, 
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  customUrls = {},
  customGumroadUrls = {}
}) {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory && selectedCategory !== 'all') {
        if (p.category !== selectedCategory) return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== 'all') {
        if (p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(query);
        const matchDesc = p.shortDescription.toLowerCase().includes(query);
        const matchCat = p.categoryName.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
      return 0; // default featured
    });
  }, [products, selectedCategory, selectedDifficulty, searchQuery, sortBy]);

  return (
    <div className="py-10 bg-[#F8F5EE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8E2D5] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">
                Digital Woodworking Catalog
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#202522] tracking-tight mt-1">
                {selectedCategory === 'all' || !selectedCategory
                  ? 'All Woodworking Plans' 
                  : CATEGORIES.find(c => c.id === selectedCategory)?.name || 'Woodworking Plans'}
              </h1>
              <p className="text-xs sm:text-sm text-[#6B6355] mt-1">
                Downloadable PDF blueprints with 1:1 templates, exact cut lists, and material sheets.
              </p>
            </div>

            <div className="text-xs text-[#8C8375] font-semibold bg-[#FAF7F2] px-3 py-1.5 rounded-lg border border-[#E8E2D5] self-start md:self-auto">
              Showing {filteredProducts.length} plans
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-6 pt-6 border-t border-[#F2EDE2] flex flex-wrap items-center justify-between gap-4 text-xs">
            
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  selectedCategory === 'all' || !selectedCategory
                    ? 'bg-[#202522] text-white'
                    : 'bg-[#FAF7F2] text-[#474136] hover:bg-[#EFE8DA]'
                }`}
              >
                All
              </button>

              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#202522] text-white'
                      : 'bg-[#FAF7F2] text-[#474136] hover:bg-[#EFE8DA]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Difficulty & Sort Controls */}
            <div className="flex items-center gap-3 ml-auto">
              
              {/* Difficulty */}
              <div className="flex items-center gap-1.5">
                <span className="text-[#7A7265] font-medium hidden sm:inline">Level:</span>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-2.5 py-1.5 bg-[#FAF7F2] border border-[#D9D1C1] rounded-lg text-xs text-[#202522] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-1.5">
                <span className="text-[#7A7265] font-medium hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-2.5 py-1.5 bg-[#FAF7F2] border border-[#D9D1C1] rounded-lg text-xs text-[#202522] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="reviews">Most Reviewed</option>
                </select>
              </div>

            </div>

          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                customUrl={customUrls[product.id] || customGumroadUrls[product.id]}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E8E2D5] space-y-3">
            <Search className="w-10 h-10 text-neutral-300 mx-auto" />
            <h3 className="text-base font-bold text-[#202522]">No woodworking plans found</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              Try adjusting your search terms or clearing the selected category and difficulty filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedDifficulty('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#B77A43] text-white text-xs font-semibold rounded-lg hover:bg-[#9E6330]"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
