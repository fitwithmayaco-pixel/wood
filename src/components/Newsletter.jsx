import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#EFE8DA] py-14 sm:py-16 border-b border-[#DFD6C3]">
      {/* Decorative Wood Grain Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80')`
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
        
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#202522]">
          Get Inspired to Build Something Great.
        </h2>

        <p className="text-xs sm:text-sm text-[#5C5447] max-w-xl mx-auto leading-relaxed">
          Join our newsletter for weekly new digital woodworking plans, free workshop project sheets, exclusive Gumroad discounts, and timber building tips.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-100 text-emerald-800 text-sm font-semibold border border-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Thank you for subscribing! Check your inbox for your free plan guide.</span>
          </div>
        ) : (
          <form 
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-lg mx-auto pt-2"
          >
            <div className="relative w-full">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white text-xs sm:text-sm text-[#202522] rounded-lg border border-[#D5CCBA] focus:outline-none focus:ring-2 focus:ring-[#B77A43] placeholder:text-neutral-400 shadow-xs"
              />
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-[#B77A43] hover:bg-[#9E6330] text-white text-xs sm:text-sm font-bold rounded-lg shadow-md transition-all active:scale-95 shrink-0"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-[11px] text-[#857B6C] pt-1">
          No spam ever. Unsubscribe with 1-click anytime.
        </p>

      </div>
    </section>
  );
}
