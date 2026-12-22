import React from 'react';
import { Sparkles, CheckCircle2, Download, Layers, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

export default function BundleDealsView({ onQuickView, customGumroadUrls = {} }) {
  const bundles = [
    {
      id: 'ultimate-mega-bundle',
      title: 'The Ultimate Woodworking Collection (1,000+ Plans)',
      tagline: 'Our Complete Digital Woodworking Library',
      price: 49.00,
      originalPrice: 199.00,
      save: '75%',
      plansCount: '1,000+ Plans',
      gumroadUrl: customGumroadUrls['ultimate-mega-bundle'] || 'https://gumroad.com/l/timberplan-ultimate-mega-bundle',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      badge: 'Most Popular',
      features: [
        '1,000+ Printable PDF Project Blueprints',
        '3D CAD & SketchUp Editable Source Files',
        'Every Category: Furniture, Sheds, Outdoor, Storage & Decor',
        'Lifetime Free Access to all Future Released Plans',
        'Optimized Cut Lists & Wood Shop Waste Reducer Guide',
        'Direct Priority VIP Email Woodworking Assistance'
      ]
    },
    {
      id: 'outdoor-living-bundle',
      title: 'Outdoor Patio & Backyard Mega Bundle',
      tagline: 'Build Your Dream Backyard Oasis',
      price: 29.00,
      originalPrice: 89.00,
      save: '67%',
      plansCount: '65+ Plans',
      gumroadUrl: customGumroadUrls['outdoor-living-bundle'] || 'https://gumroad.com/l/timberplan-outdoor-bundle',
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
      badge: 'Best For Outdoors',
      features: [
        'Adirondack Chairs, Rockers & Matching Footstools',
        'Picnic Tables, Farmhouse Patio Tables & Benches',
        'Cedar Pergolas, Arbors & Garden Trellises',
        'Raised Garden Planters & Elevated Herb Beds',
        'Fire Pit Surround Benches & Loungers'
      ]
    },
    {
      id: 'workshop-builder-bundle',
      title: 'Workshop Storage & Workbench Master Suite',
      tagline: 'Transform Your Garage or Woodshop',
      price: 24.00,
      originalPrice: 75.00,
      save: '68%',
      plansCount: '45+ Plans',
      gumroadUrl: customGumroadUrls['workshop-builder-bundle'] || 'https://gumroad.com/l/timberplan-workshop-bundle',
      image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=800&q=80',
      badge: 'Shop Favorite',
      features: [
        'Heavy-Duty Mobile Workbenches with Caster Bases',
        'French Cleat Tool Wall Storage & Custom Tool Holders',
        'Miter Saw Stations with Dust Hood Integration',
        'Lumber Storage Racks & Scrap Wood Carts',
        'Table Saw Outfeed Tables & Assembly Benches'
      ]
    }
  ];

  const handleBuy = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-12 bg-[#F8F5EE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EADCC8] text-[#73522C] text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#B77A43]" />
            <span>Exclusive Digital Bundles</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#202522]">
            Woodworking Mega Bundles
          </h1>

          <p className="text-sm sm:text-base text-[#6B6355]">
            Save up to 75% by getting complete project libraries in one digital download package. Instant access via Gumroad.
          </p>
        </div>

        {/* Bundles List */}
        <div className="space-y-8">
          {bundles.map((bundle, index) => (
            <div 
              key={bundle.id}
              className={`bg-white rounded-2xl border ${index === 0 ? 'border-2 border-[#B77A43] shadow-xl' : 'border-[#E8E2D5] shadow-xs'} overflow-hidden transition-all`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Image */}
                <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
                  <img
                    src={bundle.image}
                    alt={bundle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-[#202522] text-[#F5F0E7] text-xs font-bold px-3 py-1 rounded-md shadow">
                    {bundle.badge}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 text-[#202522] text-xs font-extrabold px-3 py-1 rounded-md shadow">
                    {bundle.plansCount}
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">
                      {bundle.tagline}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#202522]">
                      {bundle.title}
                    </h2>

                    {/* Features check list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {bundle.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#524B40]">
                          <CheckCircle2 className="w-4 h-4 text-[#B77A43] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Buy Action */}
                  <div className="pt-4 border-t border-[#F2EDE2] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#202522]">
                        ${bundle.price.toFixed(2)}
                      </span>
                      <span className="text-sm text-[#9C9485] line-through">
                        ${bundle.originalPrice.toFixed(2)}
                      </span>
                      <span className="bg-[#B77A43] text-white text-xs font-bold px-2 py-0.5 rounded">
                        Save {bundle.save}
                      </span>
                    </div>

                    <button
                      onClick={() => handleBuy(bundle.gumroadUrl)}
                      className="px-6 py-3.5 bg-[#B77A43] hover:bg-[#9E6330] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
                    >
                      <span>Get Instant Access on Gumroad</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
