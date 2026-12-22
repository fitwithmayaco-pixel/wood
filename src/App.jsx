import React, { useState, useEffect } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import CategoriesSection from './components/CategoriesSection';
import BestSellingSection from './components/BestSellingSection';
import HowItWorksAndWhyChooseUs from './components/HowItWorksAndWhyChooseUs';
import ReviewsAndFAQ from './components/ReviewsAndFAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

import ShopCatalogView from './components/ShopCatalogView';
import BundleDealsView from './components/BundleDealsView';
import { AboutView, ContactView } from './components/AboutAndContactView';
import ProductDetailModal from './components/ProductDetailModal';
import PolicyModal from './components/PolicyModal';
import HowItWorksModal from './components/HowItWorksModal';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';

import { PRODUCTS } from './data/products';
import { CATEGORIES } from './data/categories';
import { FAQS } from './data/reviewsAndFaq';
import { getCurrentUserSession, fetchRemoteProducts, isSupabaseConfigured, supabase, fetchUserRole } from './lib/supabase';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'shop' | 'bundles' | 'about' | 'faq' | 'contact' | 'admin'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [policyModalType, setPolicyModalType] = useState(null);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Authentication & Role State
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState('user'); // 'user' | 'admin'

  // Products State (Saved in LocalStorage for real-time live editing)
  const [productsList, setProductsList] = useState(() => {
    try {
      const saved = localStorage.getItem('timberplan_products');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error reading stored products', e);
    }
    return PRODUCTS;
  });

  // Categories State
  const [categoriesList, setCategoriesList] = useState(() => {
    try {
      const saved = localStorage.getItem('timberplan_categories');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error reading stored categories', e);
    }
    return CATEGORIES;
  });

  // Custom Redirect URLs map
  const [customUrls, setCustomUrls] = useState(() => {
    try {
      const saved = localStorage.getItem('timberplan_custom_urls');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error reading localStorage for custom URLs', e);
    }
    const initialMap = {};
    PRODUCTS.forEach((p) => {
      initialMap[p.id] = p.purchaseUrl || p.gumroadUrl;
    });
    return initialMap;
  });

  // Initialize Session on Load & Subscribe to Supabase Auth State Changes
  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        const session = await getCurrentUserSession();
        if (!isMounted) return;
        if (session) {
          setCurrentUser(session.user);
          setUserRole(session.role || 'user');
        } else {
          setCurrentUser(null);
          setUserRole('user');
        }
      } catch (err) {
        console.warn('Auth check error', err);
      }
    }
    checkAuth();

    // Re-check role whenever user returns to the tab (e.g., after updating role in Supabase)
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        checkAuth();
      }
    };
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    // Listen to real-time auth changes from Supabase
    let subscription = null;
    if (supabase) {
      const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (!isMounted) return;
        if (session?.user) {
          const role = await fetchUserRole(session.user);
          if (!isMounted) return;
          setCurrentUser(session.user);
          setUserRole(role);
        } else {
          setCurrentUser(null);
          setUserRole('user');
        }
      });
      subscription = data?.subscription;
    }

    return () => {
      isMounted = false;
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      subscription?.unsubscribe();
    };
  }, []);

  // Sync with Supabase if configured
  useEffect(() => {
    async function syncSupabase() {
      if (isSupabaseConfigured) {
        const remote = await fetchRemoteProducts();
        if (remote && remote.length > 0) {
          setProductsList(remote);
        }
      }
    }
    syncSupabase();
  }, []);

  // Handlers for Admin changes
  const handleSaveProducts = (newProducts) => {
    setProductsList(newProducts);
    try {
      localStorage.setItem('timberplan_products', JSON.stringify(newProducts));
    } catch (e) {
      console.error('Failed to save products to localStorage', e);
    }
  };

  const handleSaveCategories = (newCategories) => {
    setCategoriesList(newCategories);
    try {
      localStorage.setItem('timberplan_categories', JSON.stringify(newCategories));
    } catch (e) {
      console.error('Failed to save categories to localStorage', e);
    }
  };

  const handleSaveCustomUrls = (newUrls) => {
    setCustomUrls(newUrls);
    try {
      localStorage.setItem('timberplan_custom_urls', JSON.stringify(newUrls));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplorePlans = () => {
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (user, role) => {
    setCurrentUser(user);
    setUserRole(role);
  };

  // If in Admin Dashboard view, render full admin panel
  if (activeTab === 'admin') {
    return (
      <>
        <AdminDashboard
          products={productsList}
          categories={categoriesList}
          onSaveProducts={handleSaveProducts}
          onSaveCategories={handleSaveCategories}
          customUrls={customUrls}
          onSaveCustomUrls={handleSaveCustomUrls}
          currentUser={currentUser}
          userRole={userRole}
          onOpenAuth={() => setAuthModalOpen(true)}
          onExitAdmin={() => setActiveTab('home')}
        />

        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          currentUser={currentUser}
          userRole={userRole}
          onAuthSuccess={handleAuthSuccess}
          onOpenAdmin={() => setActiveTab('admin')}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#292721] font-sans antialiased selection:bg-[#B77A43] selection:text-white">
      
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Header with Logo, Navigation, Search, Admin button, and User Avatar Dropdown */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectCategory={handleCategorySelect}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenAdmin={() => setActiveTab('admin')}
        currentUser={currentUser}
        userRole={userRole}
        onLogoutSuccess={() => {
          setCurrentUser(null);
          setUserRole('user');
        }}
        onOpenPolicy={(policy) => setPolicyModalType(policy)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* 3. Hero Section matching mockup Image 3 */}
            <Hero
              onExploreClick={handleExplorePlans}
              onHowItWorksClick={() => setHowItWorksOpen(true)}
            />

            {/* 4. Trust Bar */}
            <TrustBar />

            {/* 5. Shop by Category */}
            <CategoriesSection
              onSelectCategory={handleCategorySelect}
              onViewAll={handleExplorePlans}
            />

            {/* 6 & 7. Best Selling Plans & Featured Mega Bundle */}
            <BestSellingSection
              products={productsList}
              onQuickView={(prod) => setSelectedProduct(prod)}
              onViewAll={handleExplorePlans}
              customUrls={customUrls}
            />

            {/* 8 & 9. How It Works (4 Steps) & Why Choose Us */}
            <HowItWorksAndWhyChooseUs />

            {/* 11 & 12. Customer Reviews & FAQ Accordion */}
            <ReviewsAndFAQ
              onViewAllFaqs={() => {
                setActiveTab('faq');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 13. Newsletter Banner */}
            <Newsletter />
          </>
        )}

        {/* Shop All Catalog View */}
        {activeTab === 'shop' && (
          <ShopCatalogView
            products={productsList}
            onQuickView={(prod) => setSelectedProduct(prod)}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            customUrls={customUrls}
          />
        )}

        {/* Bundle Deals View */}
        {activeTab === 'bundles' && (
          <BundleDealsView
            onQuickView={(prod) => setSelectedProduct(prod)}
            customUrls={customUrls}
          />
        )}

        {/* About Us View */}
        {activeTab === 'about' && (
          <AboutView onExplorePlans={handleExplorePlans} />
        )}

        {/* FAQ Dedicated View */}
        {activeTab === 'faq' && (
          <div className="py-12 bg-[#F8F5EE] min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Help Center</span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202522]">Frequently Asked Questions</h1>
                <p className="text-xs sm:text-sm text-[#6B6355]">Everything you need to know about our digital plans, file delivery, and lumber guides.</p>
              </div>

              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-6 border border-[#E8E2D5] shadow-xs space-y-2">
                    <h3 className="font-bold text-base text-[#202522]">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-[#5C5447] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Contact Us View */}
        {activeTab === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* 14. Footer with all important links & legal disclaimers */}
      <Footer
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPolicy={(policy) => setPolicyModalType(policy)}
        onSelectCategory={handleCategorySelect}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          customUrl={customUrls[selectedProduct.id]}
        />
      )}

      {/* Legal & Policies Modal */}
      {policyModalType && (
        <PolicyModal
          policyType={policyModalType}
          onClose={() => setPolicyModalType(null)}
        />
      )}

      {/* How It Works Modal */}
      {howItWorksOpen && (
        <HowItWorksModal
          onClose={() => setHowItWorksOpen(false)}
          onShopPlans={handleExplorePlans}
        />
      )}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        currentUser={currentUser}
        userRole={userRole}
        onAuthSuccess={handleAuthSuccess}
        onOpenAdmin={() => setActiveTab('admin')}
      />

    </div>
  );
}
