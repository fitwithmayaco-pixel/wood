import React, { useState } from 'react';
import { Mail, MapPin, Clock, MessageSquare, CheckCircle, ShieldCheck, Heart } from 'lucide-react';

export function AboutView({ onExplorePlans }) {
  return (
    <div className="py-12 bg-[#F8F5EE] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Our Story</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202522]">
            Crafting Accurate Blueprints for Real Woodworkers
          </h1>
          <p className="text-sm sm:text-base text-[#6B6355] max-w-2xl mx-auto">
            TimberPlanStudio was founded with one simple mission: eliminate the guesswork, wasted lumber, and confusing diagrams in DIY woodworking.
          </p>
        </div>

        {/* Feature Story Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E8E2D5] shadow-xs space-y-6">
          <div className="relative aspect-21/9 rounded-xl overflow-hidden bg-neutral-900 mb-6">
            <img 
              src="/images/hero-workshop.jpg" 
              alt="TimberPlanStudio workshop" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <span className="text-white text-lg font-bold">From our workshop bench to yours.</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-[#474034] leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#202522]">Why We Started TimberPlanStudio</h3>
              <p>
                Too many online woodworking plans are incomplete sketches with missing dimensions, incorrect screw lengths, or wood cut lists that leave you running back and forth to the lumber yard three times in one weekend.
              </p>
              <p>
                Every plan at TimberPlanStudio is digitally modeled in 3D CAD, physically prototype-tested in a real workshop, and verified for structural durability before being released.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#202522]">Engineered for Minimal Waste</h3>
              <p>
                Lumber is expensive. That's why our cutting diagrams are mathematically optimized to fit standard dimensional timber (2x4, 2x6, 1x6, 4x8 plywood sheets) with less than 5% total scrap.
              </p>
              <p>
                Whether you're building your first Adirondack chair or framing an entire 10x12 garden shed, our step-by-step guides give you the confidence to build with precision.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#F2EDE2] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#202522]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Tested by 12,000+ Woodworkers Worldwide</span>
            </div>

            <button
              onClick={onExplorePlans}
              className="px-5 py-2.5 bg-[#B77A43] hover:bg-[#9E6330] text-white text-xs font-bold rounded-lg shadow transition-all"
            >
              Browse All Plans →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export function ContactView() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-[#F8F5EE] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#B77A43]">Get in Touch</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202522]">
            Contact Customer Support
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6355] max-w-xl mx-auto">
            Have a question about a plan, lumber sizes, or need help with a digital download? We're here to help you build successfully.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Info Side */}
          <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-[#E8E2D5] space-y-6">
            <h3 className="font-bold text-base text-[#202522]">Direct Contact</h3>
            
            <div className="space-y-4 text-xs text-[#524B40]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold block text-[#202522]">Email Support</span>
                  <span>support@timberplanstudio.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold block text-[#202522]">Response Time</span>
                  <span>Within 24 hours (Monday - Saturday)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold block text-[#202522]">Order Lookups</span>
                  <span>Have your Gumroad invoice or email handy for immediate file assistance.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2D5]">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-[#202522]">Message Received!</h3>
                <p className="text-xs text-[#6B6355] max-w-sm mx-auto">
                  Thank you for reaching out. One of our workshop team members will reply to your email address shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-4 py-2 bg-[#202522] text-white text-xs font-semibold rounded-lg"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-[#202522] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#202522] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#202522] mb-1">Project or Order Reference</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder="e.g. Adirondack Chair Plan dimensions inquiry"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#202522] mb-1">How can we help you?</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF8F5] rounded-lg border border-[#D9D1C1] focus:outline-none focus:ring-1 focus:ring-[#B77A43]"
                    placeholder="Describe your woodworking question or build inquiry..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#B77A43] hover:bg-[#9E6330] text-white font-bold rounded-lg shadow transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
