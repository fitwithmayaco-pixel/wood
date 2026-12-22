import React, { useState } from 'react';
import { X, Save, RefreshCw, ExternalLink, Check, Link2, Info } from 'lucide-react';

export default function GumroadSettingsModal({ 
  products, 
  customUrls, 
  onSaveUrls, 
  onClose 
}) {
  const [urls, setUrls] = useState({ ...customUrls });
  const [defaultStore, setDefaultStore] = useState(
    customUrls['__defaultStore'] || 'https://timberplanstudio.gumroad.com'
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const handleUrlChange = (id, val) => {
    setUrls(prev => ({ ...prev, [id]: val }));
  };

  const handleSave = () => {
    const updated = {
      ...urls,
      '__defaultStore': defaultStore
    };
    onSaveUrls(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Reset all product Gumroad links to default?')) {
      const resetMap = {};
      products.forEach(p => {
        resetMap[p.id] = p.gumroadUrl;
      });
      resetMap['__defaultStore'] = 'https://timberplanstudio.gumroad.com';
      setUrls(resetMap);
      setDefaultStore('https://timberplanstudio.gumroad.com');
      onSaveUrls(resetMap);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D9D1C1]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E8E2D5] bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center font-bold">
              <Link2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#202522]">Gumroad Link Manager</h3>
              <p className="text-xs text-[#7A7265]">Connect your thumbnails and "Buy" buttons directly to your Gumroad listings</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="p-4 bg-[#FAF2E6] border-b border-[#EADCC8] text-xs text-[#73522C] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#B77A43] shrink-0 mt-0.5" />
          <div>
            <strong>How this works:</strong> Whenever a visitor clicks on any product thumbnail or the "Buy" button, they are redirected straight to that product's Gumroad page. You can paste your actual Gumroad links here anytime!
          </div>
        </div>

        {/* Body Form */}
        <div className="p-6 space-y-6 text-xs text-[#292721]">
          
          {/* Default Store URL */}
          <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E8E2D5]">
            <label className="block font-bold text-sm text-[#202522] mb-1">
              Your Gumroad Profile / Store Homepage
            </label>
            <p className="text-[11px] text-[#7A7265] mb-2">Used for header & footer store links.</p>
            <div className="flex gap-2">
              <input
                type="url"
                value={defaultStore}
                onChange={(e) => setDefaultStore(e.target.value)}
                placeholder="https://yourname.gumroad.com"
                className="w-full px-3 py-2 bg-white rounded-lg border border-[#D5CCBA] focus:outline-none focus:ring-2 focus:ring-[#B77A43]"
              />
              <button
                type="button"
                onClick={() => window.open(defaultStore, '_blank')}
                className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-neutral-700 flex items-center gap-1 font-semibold shrink-0"
              >
                <span>Test</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Product Specific Links */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-[#202522]">Individual Product Gumroad Links</h4>
              <button
                type="button"
                onClick={handleReset}
                className="text-[11px] text-[#8C8375] hover:text-[#B77A43] flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset to Defaults</span>
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {products.map((p) => {
                const currentUrl = urls[p.id] || p.gumroadUrl;
                return (
                  <div key={p.id} className="p-3 bg-white rounded-xl border border-[#E8E2D5] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#202522]">{p.title}</span>
                      <span className="text-[11px] font-semibold text-[#B77A43]">${p.price.toFixed(2)}</span>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={currentUrl}
                        onChange={(e) => handleUrlChange(p.id, e.target.value)}
                        placeholder="https://gumroad.com/l/your-product-slug"
                        className="w-full px-3 py-1.5 text-xs bg-[#FAF8F5] rounded-md border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                      />
                      <button
                        type="button"
                        onClick={() => window.open(currentUrl, '_blank')}
                        className="px-2.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 rounded-md text-[11px] font-medium text-neutral-700 flex items-center gap-1 shrink-0"
                        title="Open this link in new tab"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Test</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 bg-[#FAF8F5] border-t border-[#E8E2D5] flex items-center justify-between">
          <div>
            {savedNotice && (
              <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                <Check className="w-4 h-4" />
                Saved to browser memory!
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#D9D1C1] text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
            >
              Close
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg bg-[#B77A43] hover:bg-[#9E6330] text-white text-xs font-bold shadow flex items-center gap-1.5 active:scale-95"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Gumroad Links</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
