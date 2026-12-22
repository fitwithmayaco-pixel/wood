import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, User, Heart, Menu, X, ChevronDown, LayoutDashboard, 
  LogIn, LogOut, Shield, HelpCircle, FileText, CheckCircle2, Bookmark 
} from 'lucide-react';
import { logoutUser } from '../lib/supabase';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  setSearchQuery, 
  onSelectCategory,
  onOpenAuth,
  onOpenAdmin,
  currentUser,
  userRole,
  onLogoutSuccess,
  onOpenPolicy,
  savedCount = 0
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'outdoor-furniture', name: 'Outdoor Furniture' },
    { id: 'tables-chairs', name: 'Tables & Chairs' },
    { id: 'beds-bedroom', name: 'Beds & Bedroom' },
    { id: 'cabinets-shelves', name: 'Cabinets & Shelves' },
    { id: 'sheds-garages', name: 'Sheds & Garages' },
    { id: 'garden-projects', name: 'Garden Projects' },
    { id: 'storage-organization', name: 'Storage & Organization' },
    { id: 'home-decor', name: 'Home Decor' },
    { id: 'mega-bundles', name: 'Mega Bundles' },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (activeTab !== 'shop') {
      setActiveTab('shop');
    }
  };

  const handleUserLogout = async () => {
    await logoutUser();
    if (onLogoutSuccess) onLogoutSuccess();
    setUserDropdownOpen(false);
    if (activeTab === 'admin') {
      setActiveTab('home');
    }
  };

  // Get display name / initial
  const userEmail = currentUser?.email || '';
  const userInitial = userEmail ? userEmail.charAt(0).toUpperCase() : 'U';
  const username = userEmail ? userEmail.split('@')[0] : '';

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#E8E2D5] shadow-xs">
      {/* Top Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
          
          {/* Logo & Tagline */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group shrink-0"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#B77A43] shadow-sm flex items-center justify-center bg-[#202522]">
              <img 
                src="/images/logo.png" 
                alt="TimberPlanStudio Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=150&q=80';
                }}
              />
            </div>
            <div>
              <div className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#202522] flex items-center">
                <span>Timber</span>
                <span className="text-[#B77A43]">Plan</span>
                <span className="text-[#202522]">Studio</span>
              </div>
              <p className="text-[11px] font-medium tracking-wider uppercase text-[#7A7265]">
                Plan It • Build It • Create It
              </p>
            </div>
          </button>

          {/* Search Bar */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-xl mx-2"
          >
            <div className="relative w-full flex items-center">
              <input
                type="text"
                placeholder="Search for woodworking plans, sheds, tables..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'shop' && e.target.value.trim().length > 0) {
                    setActiveTab('shop');
                  }
                }}
                className="w-full pl-4 pr-12 py-2.5 text-sm bg-white border border-[#D9D1C1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B77A43] text-[#292721] placeholder:text-[#8C8375] transition-all shadow-2xs"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-3 bg-[#B77A43] hover:bg-[#9E6330] text-white rounded-md flex items-center justify-center transition-colors shadow-xs"
                title="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* ADMIN PANEL BUTTON: STRICTLY ONLY VISIBLE TO LOGGED IN ADMINS */}
            {currentUser && userRole === 'admin' && (
              <button
                onClick={onOpenAdmin}
                title="Open Store Owner Admin Dashboard"
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg shadow-xs bg-[#B77A43] hover:bg-[#9E6330] text-white transition-all active:scale-95 animate-in fade-in"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
            )}

            {/* USER AVATAR & DROPDOWN MENU */}
            <div className="relative" ref={dropdownRef}>
              {currentUser ? (
                // LOGGED IN USER AVATAR PILL
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#F2ECE1] border border-[#E0D8C8] transition-all focus:outline-none focus:ring-2 focus:ring-[#B77A43]/50"
                  aria-label="User Menu"
                >
                  <div className="w-8 h-8 rounded-full bg-[#202522] text-[#F5F0E7] border-2 border-[#B77A43] flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                    {userInitial}
                  </div>
                  <div className="hidden sm:block text-left pr-1">
                    <span className="text-xs font-bold text-[#202522] block truncate max-w-[100px] leading-tight">
                      {username}
                    </span>
                    <span className="text-[10px] text-[#B77A43] font-semibold block leading-none">
                      {userRole === 'admin' ? '★ Admin' : 'Woodworker'}
                    </span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-[#7A7265] transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                // GUEST SIGN IN BUTTON
                <button
                  onClick={onOpenAuth}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#202522] hover:bg-[#2C332F] text-white text-xs font-bold transition-all shadow-xs"
                >
                  <User className="w-3.5 h-3.5 text-[#B77A43]" />
                  <span>Sign In / Join</span>
                </button>
              )}

              {/* DROPDOWN MENU MODAL */}
              {userDropdownOpen && currentUser && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E0D8C8] py-2 z-50 animate-in fade-in slide-in-from-top-2 text-xs">
                  
                  {/* User Profile Card */}
                  <div className="px-4 py-3 border-b border-[#F2ECE1] bg-[#FAF8F5]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#202522] text-[#F5F0E7] border-2 border-[#B77A43] flex items-center justify-center font-bold text-sm uppercase">
                        {userInitial}
                      </div>
                      <div className="overflow-hidden">
                        <span className="font-extrabold text-[#202522] block truncate text-xs">
                          {userEmail}
                        </span>
                        <span className={`inline-block text-[10px] font-bold px-1.5 py-0.2 rounded mt-0.5 ${
                          userRole === 'admin' 
                            ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                            : 'bg-neutral-100 text-neutral-600'
                        }`}>
                          {userRole === 'admin' ? '⭐ Store Administrator' : 'Verified Member'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dropdown Navigation Options */}
                  <div className="py-1">
                    
                    {/* Admin Dashboard Option (Only for Admin!) */}
                    {userRole === 'admin' && (
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onOpenAdmin();
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#FAF2E6] flex items-center justify-between text-[#73522C] font-bold transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <LayoutDashboard className="w-4 h-4 text-[#B77A43]" />
                          <span>Admin Dashboard</span>
                        </span>
                        <span className="text-[10px] bg-[#B77A43] text-white px-1.5 py-0.5 rounded font-extrabold">
                          Manage
                        </span>
                      </button>
                    )}

                    {/* Shop Catalog */}
                    <button
                      onClick={() => handleNavClick('shop')}
                      className="w-full text-left px-4 py-2 hover:bg-[#FAF8F5] flex items-center gap-2.5 text-[#3D372E] font-medium transition-colors"
                    >
                      <Bookmark className="w-4 h-4 text-[#8C8375]" />
                      <span>Browse All Plans</span>
                    </button>

                    {/* Bundle Deals */}
                    <button
                      onClick={() => handleNavClick('bundles')}
                      className="w-full text-left px-4 py-2 hover:bg-[#FAF8F5] flex items-center gap-2.5 text-[#3D372E] font-medium transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#B77A43]" />
                      <span>Bundle Deals (Save 75%)</span>
                    </button>

                    {/* FAQ & Support */}
                    <button
                      onClick={() => handleNavClick('faq')}
                      className="w-full text-left px-4 py-2 hover:bg-[#FAF8F5] flex items-center gap-2.5 text-[#3D372E] font-medium transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-[#8C8375]" />
                      <span>Help Center & FAQ</span>
                    </button>

                    {/* Digital Download Policy */}
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        if (onOpenPolicy) onOpenPolicy('download');
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-[#FAF8F5] flex items-center gap-2.5 text-[#3D372E] font-medium transition-colors"
                    >
                      <FileText className="w-4 h-4 text-[#8C8375]" />
                      <span>Digital Download Policy</span>
                    </button>

                  </div>

                  {/* Sign Out Option */}
                  <div className="pt-1 border-t border-[#F2ECE1]">
                    <button
                      onClick={handleUserLogout}
                      className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-700 font-bold flex items-center gap-2.5 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>

                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#202522] hover:bg-[#F5F0E7] rounded-lg"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="relative w-full flex items-center">
            <input
              type="text"
              placeholder="Search woodworking plans..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'shop' && e.target.value.trim().length > 0) {
                  setActiveTab('shop');
                }
              }}
              className="w-full pl-3 pr-10 py-2 text-sm bg-white border border-[#D9D1C1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B77A43] text-[#292721]"
            />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 px-2.5 bg-[#B77A43] text-white rounded flex items-center justify-center"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav className="border-t border-[#EDE7DA] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:flex items-center justify-between h-11 text-xs font-semibold uppercase tracking-wider text-[#474136]">
            
            <div className="flex items-center space-x-7">
              <button
                onClick={() => handleNavClick('home')}
                className={`py-3 transition-colors ${activeTab === 'home' ? 'text-[#B77A43] border-b-2 border-[#B77A43]' : 'hover:text-[#B77A43]'}`}
              >
                Home
              </button>

              <button
                onClick={() => handleNavClick('shop')}
                className={`py-3 transition-colors ${activeTab === 'shop' ? 'text-[#B77A43] border-b-2 border-[#B77A43]' : 'hover:text-[#B77A43]'}`}
              >
                Shop All
              </button>

              {/* Categories Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  onMouseEnter={() => setCategoriesOpen(true)}
                  className="py-3 flex items-center gap-1 hover:text-[#B77A43] transition-colors"
                >
                  <span>Categories</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {categoriesOpen && (
                  <div 
                    onMouseLeave={() => setCategoriesOpen(false)}
                    className="absolute left-0 top-full w-56 bg-white border border-[#E8E2D5] rounded-lg shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1"
                  >
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          onSelectCategory(cat.id);
                          setCategoriesOpen(false);
                          setActiveTab('shop');
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-[#292721] hover:bg-[#F5F0E7] hover:text-[#B77A43] transition-colors"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavClick('bundles')}
                className={`py-3 flex items-center gap-1 text-[#B77A43] font-bold transition-colors ${activeTab === 'bundles' ? 'border-b-2 border-[#B77A43]' : ''}`}
              >
                <span className="bg-[#B77A43] text-white text-[9px] px-1.5 py-0.5 rounded uppercase">Save 75%</span>
                <span>Bundle Deals</span>
              </button>

              <button
                onClick={() => handleNavClick('about')}
                className={`py-3 transition-colors ${activeTab === 'about' ? 'text-[#B77A43] border-b-2 border-[#B77A43]' : 'hover:text-[#B77A43]'}`}
              >
                About Us
              </button>

              <button
                onClick={() => handleNavClick('faq')}
                className={`py-3 transition-colors ${activeTab === 'faq' ? 'text-[#B77A43] border-b-2 border-[#B77A43]' : 'hover:text-[#B77A43]'}`}
              >
                FAQ
              </button>

              <button
                onClick={() => handleNavClick('contact')}
                className={`py-3 transition-colors ${activeTab === 'contact' ? 'text-[#B77A43] border-b-2 border-[#B77A43]' : 'hover:text-[#B77A43]'}`}
              >
                Contact Us
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs font-normal normal-case text-[#7A7265]">
              <span className="flex items-center gap-1 text-emerald-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Instant Digital Delivery
              </span>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E8E2D5] px-4 pt-3 pb-6 space-y-3 animate-in fade-in">
          
          <div className="p-3 bg-[#202522] rounded-xl text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#B77A43] text-white flex items-center justify-center font-bold text-xs uppercase">
                {userInitial}
              </div>
              <div>
                <span className="font-bold text-xs block">
                  {currentUser ? username : 'Guest Woodworker'}
                </span>
                <span className="text-[10px] text-neutral-400">
                  {currentUser ? (userRole === 'admin' ? '⭐ Admin' : 'Member') : 'Not signed in'}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              {currentUser && userRole === 'admin' && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmin();
                  }}
                  className="px-3 py-1.5 bg-[#B77A43] text-white text-xs font-bold rounded-lg flex items-center gap-1.5"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="px-3 py-1.5 bg-white/20 text-white text-xs font-bold rounded-lg"
              >
                {currentUser ? 'Profile' : 'Sign In'}
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <button
              onClick={() => handleNavClick('home')}
              className="text-left py-2 font-medium text-sm text-[#202522] hover:text-[#B77A43]"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className="text-left py-2 font-medium text-sm text-[#202522] hover:text-[#B77A43]"
            >
              Shop All Plans
            </button>
            <button
              onClick={() => handleNavClick('bundles')}
              className="text-left py-2 font-medium text-sm text-[#B77A43] flex items-center justify-between"
            >
              <span>Featured Mega Bundles</span>
              <span className="bg-[#B77A43] text-white text-[10px] px-2 py-0.5 rounded">Special</span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="text-left py-2 font-medium text-sm text-[#202522] hover:text-[#B77A43]"
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick('faq')}
              className="text-left py-2 font-medium text-sm text-[#202522] hover:text-[#B77A43]"
            >
              FAQ
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left py-2 font-medium text-sm text-[#202522] hover:text-[#B77A43]"
            >
              Contact Us
            </button>
          </div>

          <div className="pt-3 border-t border-neutral-200">
            <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Categories</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {categories.slice(1).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMobileMenuOpen(false);
                    setActiveTab('shop');
                  }}
                  className="text-left p-1.5 rounded hover:bg-[#F5F0E7] text-[#474136]"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
