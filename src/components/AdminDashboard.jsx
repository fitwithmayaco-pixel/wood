import React, { useState } from 'react';
import { 
  LayoutDashboard, Package, FolderTree, Star, Settings, Plus, Edit3, Trash2, 
  ExternalLink, ArrowLeft, Search, Save, X, Check, Eye, DollarSign, 
  Upload, Shield, AlertTriangle, Lock, Link2 
} from 'lucide-react';

export default function AdminDashboard({ 
  products, 
  categories, 
  onSaveProducts, 
  onSaveCategories,
  customUrls,
  onSaveCustomUrls,
  currentUser,
  userRole,
  onOpenAuth,
  onExitAdmin 
}) {
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'categories'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Product Modal (Add / Edit)
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  
  // Category Modal (Add)
  const [editingCategory, setEditingCategory] = useState(null);

  // Notification Toast
  const [notification, setNotification] = useState('');

  // Store Settings
  const [storeSettings, setStoreSettings] = useState(() => {
    return {
      defaultStoreUrl: customUrls['__defaultStore'] || 'https://timberplanstudio.gumroad.com',
      brandName: 'TimberPlanStudio',
      tagline: 'Plan It. Build It. Create It.',
      supportEmail: 'support@timberplanstudio.com'
    };
  });

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  // 1. ROLE GUARD: Check if user is an admin
  if (!currentUser || userRole !== 'admin') {
    return (
      <div className="min-h-screen bg-[#F4EFE6] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-lg w-full p-8 border border-[#D9D1C1] shadow-2xl text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7 text-[#B77A43]" />
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#202522]">Admin Access Restricted</h2>
            <p className="text-xs sm:text-sm text-[#6B6355] mt-1.5 leading-relaxed">
              {!currentUser ? (
                'You must be signed in with an administrator account to view and manage products.'
              ) : (
                <span>
                  Signed in as <strong>{currentUser.email}</strong>. This account has the role <strong>"{userRole}"</strong>, which does not have admin permissions.
                </span>
              )}
            </p>
          </div>

          {currentUser && userRole !== 'admin' && (
            <div className="p-4 bg-[#FAF2E6] border border-[#EADBCA] rounded-xl text-left text-xs space-y-1.5 text-[#73522C]">
              <div className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#B77A43]" />
                <span>Security Notice</span>
              </div>
              <p>This dashboard is accessible only to authorized administrators. If you believe this is an error, please verify your login credentials.</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {!currentUser ? (
              <button
                onClick={onOpenAuth}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold rounded-lg text-xs shadow transition-all"
              >
                Sign In to Admin
              </button>
            ) : (
              <button
                onClick={() => window.location.reload()}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold rounded-lg text-xs shadow transition-all"
              >
                Refresh Permissions
              </button>
            )}

            <button
              onClick={onExitAdmin}
              className="w-full sm:w-auto px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-[#202522] font-semibold rounded-lg text-xs transition-colors"
            >
              Back to Store
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Filter products by search
  const filteredProducts = products.filter(p => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q);
  });

  // Handle Local File Upload for Images
  const handleImageFileUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct(prev => ({
          ...prev,
          [field]: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Open Add Product
  const handleOpenAddProduct = () => {
    setIsNewProduct(true);
    setEditingProduct({
      id: `plan-${Date.now()}`,
      title: '',
      slug: '',
      category: categories[0]?.id || 'outdoor-furniture',
      categoryName: categories[0]?.name || 'Outdoor Furniture',
      price: 9.99,
      originalPrice: 19.99,
      rating: 5.0,
      reviewsCount: 1,
      isBestseller: false,
      isFeatured: false,
      isBundle: false,
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
      blueprintImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
      difficulty: 'Beginner',
      timeToBuild: '1 Weekend',
      estimatedCost: '$40 - $70 Lumber',
      dimensions: '36" H x 30" W x 34" D',
      purchaseUrl: 'https://your-download-link.com/plan', // Custom destination redirect link!
      shortDescription: 'Clear, step-by-step woodworking blueprints with cutting list and 3D diagrams.',
      fullDescription: 'Comprehensive digital guide for home woodworkers. Engineered to maximize dimensional lumber yield and minimize shop waste.',
      materials: ['2x4s Kiln Dried Lumber', '2-1/2" Pocket Hole Screws', 'Waterproof Wood Glue'],
      tools: ['Miter Saw or Circular Saw', 'Cordless Drill', 'Random Orbital Sander'],
      digitalContents: ['Printable PDF Blueprints', 'Full Cutting List', 'Step-by-step 3D Guide']
    });
  };

  // Open Edit Product
  const handleOpenEditProduct = (prod) => {
    setIsNewProduct(false);
    const existingRedirectLink = customUrls[prod.id] || prod.purchaseUrl || prod.gumroadUrl;
    setEditingProduct({
      ...prod,
      purchaseUrl: existingRedirectLink
    });
  };

  // Submit Product Form
  const handleSaveProductSubmit = (e) => {
    e.preventDefault();
    if (!editingProduct.title.trim()) {
      alert('Please enter a product title');
      return;
    }

    let updatedList;
    if (isNewProduct) {
      updatedList = [editingProduct, ...products];
    } else {
      updatedList = products.map(p => p.id === editingProduct.id ? editingProduct : p);
    }

    onSaveProducts(updatedList);

    const updatedUrls = {
      ...customUrls,
      [editingProduct.id]: editingProduct.purchaseUrl
    };
    onSaveCustomUrls(updatedUrls);

    setEditingProduct(null);
    showNotification(isNewProduct ? 'New plan added to store!' : 'Plan updated successfully!');
  };

  // Delete Product
  const handleDeleteProduct = (productId, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      const updatedList = products.filter(p => p.id !== productId);
      onSaveProducts(updatedList);
      showNotification('Plan deleted.');
    }
  };

  // Toggle Bestseller
  const handleToggleBestseller = (productId) => {
    const updatedList = products.map(p => {
      if (p.id === productId) {
        return { ...p, isBestseller: !p.isBestseller };
      }
      return p;
    });
    onSaveProducts(updatedList);
    showNotification('Bestseller status updated.');
  };

  // Add Category
  const handleSaveCategorySubmit = (e) => {
    e.preventDefault();
    if (!editingCategory.name.trim()) return;

    const newCat = {
      id: editingCategory.id || editingCategory.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: editingCategory.name,
      description: editingCategory.description || '',
      image: editingCategory.image || 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80',
      count: 0
    };

    const updated = [...categories, newCat];
    onSaveCategories(updated);
    setEditingCategory(null);
    showNotification(`Category "${newCat.name}" created!`);
  };

  // Delete Category
  const handleDeleteCategory = (catId, catName) => {
    if (window.confirm(`Delete category "${catName}"?`)) {
      const updated = categories.filter(c => c.id !== catId);
      onSaveCategories(updated);
      showNotification(`Category deleted.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#292721] flex flex-col font-sans">
      
      {/* Top Admin Navigation Header */}
      <header className="bg-[#202522] text-[#F5F0E7] border-b border-[#2E3531] px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Logo & Portal Badge */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#B77A43] bg-neutral-900 shrink-0">
              <img src="/images/logo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white">TimberPlanStudio</span>
                <span className="bg-[#B77A43] text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                  Admin Panel
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-500/40">
                  {currentUser.email}
                </span>
              </div>
              <p className="text-[11px] text-[#A8A196]">Manage Products, Thumbnails, Categories & Redirect Links</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onExitAdmin}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold border border-white/20 transition-all active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Store</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        
        {/* Toast Notification */}
        {notification && (
          <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-between shadow-sm animate-in fade-in duration-200">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              {notification}
            </span>
            <button onClick={() => setNotification('')}>✕</button>
          </div>
        )}

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-[#E0D8C8] pb-3 text-xs font-bold uppercase tracking-wider overflow-x-auto">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === 'products'
                ? 'bg-[#202522] text-white shadow-xs'
                : 'text-[#6B6355] hover:bg-[#EAE2D2] hover:text-[#202522]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Manage Plans ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeTab === 'categories'
                ? 'bg-[#202522] text-white shadow-xs'
                : 'text-[#6B6355] hover:bg-[#EAE2D2] hover:text-[#202522]'
            }`}
          >
            <FolderTree className="w-4 h-4" />
            <span>Manage Categories ({categories.length})</span>
          </button>
        </div>

        {/* 1. PRODUCTS MANAGEMENT TAB */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl border border-[#E5DECE] shadow-xs p-6 space-y-6">
            
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#202522]">Woodworking Plans Catalog</h3>
                <p className="text-xs text-[#7A7265] mt-0.5">
                  Upload plans, customize thumbnails, prices, and destination links.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search plans..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-2 text-xs bg-[#FAF8F5] border border-[#D9D1C1] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                  />
                  <Search className="w-3.5 h-3.5 text-[#8C8375] absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>

                <button
                  onClick={handleOpenAddProduct}
                  className="px-4 py-2 bg-[#B77A43] hover:bg-[#9E6330] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Plan</span>
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto border border-[#E8E2D5] rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF8F5] border-b border-[#E8E2D5] text-[#7A7265] uppercase font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Thumbnail / Plan Title</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Difficulty</th>
                    <th className="py-3 px-4">Destination Link (Opens on Click)</th>
                    <th className="py-3 px-4 text-center">Bestseller</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {filteredProducts.map((p) => {
                    const activeUrl = customUrls[p.id] || p.purchaseUrl || p.gumroadUrl || '#';
                    return (
                      <tr key={p.id} className="hover:bg-[#FAF9F6] transition-colors">
                        
                        {/* Title & Thumb */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.title}
                              className="w-12 h-12 rounded-lg object-cover border border-[#E0D8C8] shrink-0"
                            />
                            <div>
                              <span className="font-bold text-[#202522] block line-clamp-1">{p.title}</span>
                              <span className="text-[10px] text-[#8C8375]">{p.dimensions || 'Standard dimensions'}</span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-3 px-4 text-[#524B40] font-medium">
                          {p.categoryName}
                        </td>

                        {/* Price */}
                        <td className="py-3 px-4">
                          <div className="flex items-baseline gap-1">
                            <span className="font-extrabold text-[#202522]">${p.price.toFixed(2)}</span>
                            {p.originalPrice && (
                              <span className="text-[10px] text-[#9E9586] line-through">${p.originalPrice.toFixed(2)}</span>
                            )}
                          </div>
                        </td>

                        {/* Difficulty */}
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FAF2E6] text-[#73522C] border border-[#EADBCA]">
                            {p.difficulty}
                          </span>
                        </td>

                        {/* Destination Link */}
                        <td className="py-3 px-4 max-w-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-[#7A7265] max-w-[170px]" title={activeUrl}>
                              {activeUrl}
                            </span>
                            {activeUrl !== '#' && (
                              <button
                                type="button"
                                onClick={() => window.open(activeUrl, '_blank')}
                                className="p-1 text-[#B77A43] hover:text-[#9E6330] hover:bg-[#FAF2E6] rounded"
                                title="Test link"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>

                        {/* Bestseller Toggle */}
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={() => handleToggleBestseller(p.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors ${
                              p.isBestseller
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : 'bg-neutral-100 text-neutral-400 border border-neutral-200'
                            }`}
                          >
                            {p.isBestseller ? '★ Bestseller' : 'Standard'}
                          </button>
                        </td>

                        {/* Edit & Delete Actions */}
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEditProduct(p)}
                              className="p-1.5 text-neutral-600 hover:text-[#B77A43] hover:bg-[#FAF2E6] rounded-md transition-colors"
                              title="Edit plan"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(p.id, p.title)}
                              className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                              title="Delete plan"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* 2. CATEGORIES MANAGEMENT TAB */}
        {activeTab === 'categories' && (
          <div className="bg-white rounded-2xl border border-[#E5DECE] shadow-xs p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#202522]">Product Categories</h3>
                <p className="text-xs text-[#7A7265] mt-0.5">
                  Add and manage categories shown in navigation and filters.
                </p>
              </div>

              <button
                onClick={() => setEditingCategory({ name: '', description: '', image: '' })}
                className="px-4 py-2 bg-[#B77A43] hover:bg-[#9E6330] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <div key={cat.id} className="p-4 rounded-xl border border-[#E8E2D5] bg-[#FAF8F5] flex flex-col justify-between space-y-3">
                  <div className="aspect-square rounded-lg overflow-hidden bg-neutral-200">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-[#202522]">{cat.name}</h4>
                      <button
                        onClick={() => handleDeleteCategory(cat.id, cat.name)}
                        className="text-neutral-400 hover:text-red-600 p-1"
                        title="Delete category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#7A7265] line-clamp-2 mt-1">{cat.description}</p>
                    <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#B77A43] border border-[#E0D8C8]">
                      {cat.count}+ Plans
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#D9D1C1]">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-[#E8E2D5] bg-[#FAF8F5]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center font-bold">
                  {isNewProduct ? <Plus className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-[#202522]">
                    {isNewProduct ? 'Add New Woodworking Plan' : `Edit: ${editingProduct.title}`}
                  </h3>
                  <p className="text-[11px] text-[#7A7265]">Upload thumbnail, configure details & set click redirect link</p>
                </div>
              </div>

              <button
                onClick={() => setEditingProduct(null)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProductSubmit} className="p-6 space-y-5 text-xs text-[#292721]">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Title */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#202522] mb-1">Plan Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.title}
                    onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder="e.g. Modern Outdoor Adirondack Chair Plans"
                  />
                </div>

                {/* DESTINATION PURCHASE / DOWNLOAD LINK */}
                <div className="sm:col-span-2 bg-[#FAF2E6] p-4 rounded-xl border border-[#EADBCA] space-y-1.5">
                  <label className="block font-bold text-[#73522C] flex items-center gap-1.5">
                    <Link2 className="w-4 h-4 text-[#B77A43]" />
                    <span>Destination Link (Opens when user clicks Thumbnail or "Get Plan") *</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      required
                      value={editingProduct.purchaseUrl || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, purchaseUrl: e.target.value })}
                      className="w-full px-3 py-2 bg-white rounded-lg border border-[#D5CCBA] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                      placeholder="https://your-payment-or-download-link.com"
                    />
                    <button
                      type="button"
                      onClick={() => window.open(editingProduct.purchaseUrl, '_blank')}
                      className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-neutral-700 flex items-center gap-1 font-semibold shrink-0"
                    >
                      <span>Test</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#8A673E]">
                    Enter any link where the digital plan is hosted (e.g. your checkout link, Google Drive, Gumroad, LemonSqueezy, Etsy, etc.).
                  </p>
                </div>

                {/* Thumbnail Image URL & File Upload */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="block font-bold text-[#202522]">Product Thumbnail *</label>
                  <div className="flex flex-col sm:flex-row gap-3 items-center">
                    <input
                      type="text"
                      required
                      value={editingProduct.image || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                      placeholder="Paste image URL..."
                      className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    />
                    
                    <label className="px-3 py-2 bg-white border border-[#D9D1C1] hover:bg-[#FAF8F5] text-neutral-700 rounded-lg cursor-pointer flex items-center gap-1.5 shrink-0 font-semibold">
                      <Upload className="w-3.5 h-3.5 text-[#B77A43]" />
                      <span>Upload File</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => handleImageFileUpload(e, 'image')} 
                      />
                    </label>
                  </div>
                  
                  {editingProduct.image && (
                    <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#D9D1C1]">
                      <img src={editingProduct.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => {
                      const selectedCat = categories.find(c => c.id === e.target.value);
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value,
                        categoryName: selectedCat ? selectedCat.name : editingProduct.categoryName
                      });
                    }}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                    <option value="mega-bundles">Mega Bundles</option>
                  </select>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Skill Level</label>
                  <select
                    value={editingProduct.difficulty}
                    onChange={(e) => setEditingProduct({ ...editingProduct, difficulty: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="All Levels">All Levels (Beginner to Pro)</option>
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Sale Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                  />
                </div>

                {/* Original Price */}
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Original Price ($) (Strikethrough)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingProduct.originalPrice || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                  />
                </div>

                {/* Dimensions */}
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Dimensions</label>
                  <input
                    type="text"
                    value={editingProduct.dimensions || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, dimensions: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder='e.g. 38" H x 31" W x 36" D'
                  />
                </div>

                {/* Build Time */}
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Estimated Build Time</label>
                  <input
                    type="text"
                    value={editingProduct.timeToBuild || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, timeToBuild: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder="e.g. 1 Weekend (4 - 6 Hours)"
                  />
                </div>

                {/* Short Description */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#202522] mb-1">Short Description</label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDescription || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                  />
                </div>

                {/* Checkboxes */}
                <div className="sm:col-span-2 flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-[#202522]">
                    <input
                      type="checkbox"
                      checked={editingProduct.isBestseller || false}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isBestseller: e.target.checked })}
                      className="rounded text-[#B77A43] focus:ring-[#B77A43]"
                    />
                    <span>Show in "Best Selling Plans" on Homepage</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-bold text-[#202522]">
                    <input
                      type="checkbox"
                      checked={editingProduct.isBundle || false}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isBundle: e.target.checked })}
                      className="rounded text-[#B77A43] focus:ring-[#B77A43]"
                    />
                    <span>Is Mega Bundle</span>
                  </label>
                </div>

              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-[#E8E2D5] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 border border-[#D9D1C1] text-xs font-semibold rounded-lg hover:bg-neutral-100 text-neutral-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold rounded-lg text-xs shadow flex items-center gap-1.5 active:scale-95 transition-all"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isNewProduct ? 'Create Plan' : 'Save Changes'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ADD CATEGORY MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#D9D1C1] space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5]">
              <h3 className="font-extrabold text-base text-[#202522]">Add New Category</h3>
              <button onClick={() => setEditingCategory(null)} className="text-neutral-400 hover:text-neutral-700">✕</button>
            </div>

            <form onSubmit={handleSaveCategorySubmit} className="space-y-3">
              <div>
                <label className="block font-bold text-[#202522] mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={editingCategory.name}
                  onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                  placeholder="e.g. Workshop Jigs"
                  className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#202522] mb-1">Description</label>
                <input
                  type="text"
                  value={editingCategory.description}
                  onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                  placeholder="Short description..."
                  className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#202522] mb-1">Image URL</label>
                <input
                  type="url"
                  value={editingCategory.image}
                  onChange={(e) => setEditingCategory({ ...editingCategory, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1]"
                />
              </div>

              <div className="pt-3 border-t border-[#E8E2D5] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="px-3 py-2 rounded-lg border border-[#D9D1C1] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#B77A43] text-white rounded-lg font-bold"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
