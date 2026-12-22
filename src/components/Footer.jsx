import React from 'react';
import { Heart, Shield } from 'lucide-react';

export default function Footer({ 
  onNavigate, 
  onOpenPolicy, 
  onSelectCategory 
}) {
  return (
    <footer className="bg-[#202522] text-[#E8E2D5] pt-14 pb-8 border-t border-[#313834]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-[#2E3632]">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#B77A43] bg-neutral-900">
                <img 
                  src="/images/logo.png" 
                  alt="TimberPlanStudio" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=150&q=80';
                  }}
                />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  Timber<span className="text-[#B77A43]">Plan</span>Studio
                </span>
                <p className="text-[10px] uppercase font-semibold text-[#A89E8E] tracking-wider">
                  Plan It • Build It • Create It
                </p>
              </div>
            </div>

            <p className="text-xs text-[#B5ADA0] leading-relaxed max-w-sm">
              Premium digital woodworking plans for DIYers, weekend hobbyists, and professional woodworkers around the world. Instant download PDF blueprints, complete cut lists, and 3D CAD files.
            </p>

            {/* Social Icons (SVGs) */}
            <div className="flex items-center space-x-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#2A312D] text-[#C9BFB0] hover:text-[#B77A43] hover:bg-[#343D38] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                </svg>
              </a>
              <a 
                href="https://pinterest.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#2A312D] text-[#C9BFB0] hover:text-[#B77A43] hover:bg-[#343D38] flex items-center justify-center transition-colors"
                aria-label="Pinterest"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.07-.94-.13-2.39.03-3.42l1.24-5.26s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.57 2.26-.87 3.52-.25 1.05.53 1.91 1.57 1.91 1.88 0 3.33-1.98 3.33-4.84 0-2.53-1.82-4.3-4.42-4.3-3.01 0-4.78 2.26-4.78 4.59 0 .91.35 1.88.79 2.41.09.11.1.2.07.31l-.29 1.18c-.05.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.3 2.4-6.34 6.93-6.34 3.64 0 6.47 2.6 6.47 6.07 0 3.62-2.28 6.54-5.45 6.54-1.06 0-2.06-.55-2.4-1.2l-.65 2.48c-.24.91-.88 2.05-1.31 2.75A11.97 11.97 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z"/>
                </svg>
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#2A312D] text-[#C9BFB0] hover:text-[#B77A43] hover:bg-[#343D38] flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#2A312D] text-[#C9BFB0] hover:text-[#B77A43] hover:bg-[#343D38] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 1: Shop */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Shop</h4>
            <ul className="space-y-2.5 text-xs text-[#B5ADA0]">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#B77A43] transition-colors">
                  Shop All Plans
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('bundles')} className="hover:text-[#B77A43] transition-colors flex items-center gap-1.5">
                  <span>Bundle Deals</span>
                  <span className="bg-[#B77A43] text-white text-[9px] px-1 rounded">75% OFF</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#B77A43] transition-colors">
                  New Arrivals
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#B77A43] transition-colors">
                  Bestsellers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#B77A43] transition-colors">
                  Digital Blueprints
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Categories</h4>
            <ul className="space-y-2.5 text-xs text-[#B5ADA0]">
              <li>
                <button onClick={() => { onSelectCategory('outdoor-furniture'); onNavigate('shop'); }} className="hover:text-[#B77A43] transition-colors">
                  Outdoor Furniture
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCategory('tables-chairs'); onNavigate('shop'); }} className="hover:text-[#B77A43] transition-colors">
                  Tables & Chairs
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCategory('beds-bedroom'); onNavigate('shop'); }} className="hover:text-[#B77A43] transition-colors">
                  Beds & Bedroom
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCategory('sheds-garages'); onNavigate('shop'); }} className="hover:text-[#B77A43] transition-colors">
                  Sheds & Garages
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCategory('cabinets-shelves'); onNavigate('shop'); }} className="hover:text-[#B77A43] transition-colors">
                  Cabinets & Shelves
                </button>
              </li>
              <li>
                <button onClick={() => { onSelectCategory('all'); onNavigate('shop'); }} className="hover:text-[#B77A43] transition-colors text-[#B77A43] font-bold">
                  View All Categories →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Policies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Policies & Safety</h4>
            <ul className="space-y-2.5 text-xs text-[#B5ADA0]">
              <li>
                <button onClick={() => onOpenPolicy('privacy')} className="hover:text-[#B77A43] transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('terms')} className="hover:text-[#B77A43] transition-colors">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('refund')} className="hover:text-[#B77A43] transition-colors">
                  Refund Policy (30 Days)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('download')} className="hover:text-[#B77A43] transition-colors">
                  Digital Download Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('safety')} className="hover:text-[#B77A43] transition-colors text-amber-400/90 font-medium">
                  Woodworking Safety Disclaimer
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C8273] gap-4">
          <p>© {new Date().getFullYear()} TimberPlanStudio. All rights reserved. Plan It. Build It. Create It.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-emerald-500" />
              Instant Digital File Delivery • High-Resolution PDF & 3D CAD
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
