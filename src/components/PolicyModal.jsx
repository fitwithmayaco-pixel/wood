import React from 'react';
import { X, Shield, FileCheck, AlertTriangle, Download, RefreshCcw } from 'lucide-react';

export default function PolicyModal({ policyType, onClose }) {
  if (!policyType) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      icon: Shield,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#474034] leading-relaxed">
          <p><strong>Last Updated: November 2026</strong></p>
          <p>
            At TimberPlanStudio, we respect your privacy. Because all digital checkout and customer payments are handled through our secure merchant partner, <strong>Gumroad Inc.</strong>, we do not directly store or collect your raw credit card numbers or banking data on our local servers.
          </p>
          <h4 className="font-bold text-[#202522] text-sm pt-2">1. Information We Collect</h4>
          <p>
            When you purchase a plan or subscribe to our newsletter, Gumroad processes your name, email address, and billing country to deliver your digital download receipt and file access.
          </p>
          <h4 className="font-bold text-[#202522] text-sm pt-2">2. How Information is Used</h4>
          <p>
            Your information is solely used to deliver your purchased PDF blueprints and CAD files, send important plan updates, and notify you if you opt into our newsletter. We never sell, rent, or trade customer contact details with third-party advertisers.
          </p>
        </div>
      )
    },
    terms: {
      title: 'Terms & Conditions',
      icon: FileCheck,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#474034] leading-relaxed">
          <p><strong>Welcome to TimberPlanStudio</strong></p>
          <p>
            By accessing this website and purchasing digital plans, you agree to comply with the terms set forth herein.
          </p>
          <h4 className="font-bold text-[#202522] text-sm pt-2">1. Digital Nature of Goods</h4>
          <p>
            All products available on TimberPlanStudio are digital downloads (PDF files, cut lists, 3D diagrams). No physical wooden items, materials, or furniture will be shipped to your address.
          </p>
          <h4 className="font-bold text-[#202522] text-sm pt-2">2. Single-User Personal License</h4>
          <p>
            Each plan purchased grants you a non-exclusive license to build physical items for personal use or small-scale local craft sales. You may NOT resell, distribute, share, or upload the digital blueprint files themselves to any website or file sharing network.
          </p>
        </div>
      )
    },
    refund: {
      title: 'Refund & Satisfaction Policy',
      icon: RefreshCcw,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#474034] leading-relaxed">
          <p><strong>30-Day Woodworker Guarantee</strong></p>
          <p>
            We take immense pride in crafting clear, accurate, and easy-to-follow woodworking plans.
          </p>
          <p>
            Because digital files are immediately delivered and cannot be "returned" physically, we encourage customers to review the dimensions and tool list before purchase. However, if you discover an unresolvable technical error with a plan or are genuinely unsatisfied within 30 days of purchase, please reach out with your order receipt, and our team will make it right or issue a full refund.
          </p>
        </div>
      )
    },
    download: {
      title: 'Digital Download Policy',
      icon: Download,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#474034] leading-relaxed">
          <p><strong>Instant Automatic Delivery</strong></p>
          <p>
            Right after your transaction completes on Gumroad, your browser will immediately redirect to your private download dashboard with instant download buttons for all included PDF blueprints, cutting diagrams, and 3D files.
          </p>
          <p>
            Gumroad also immediately sends a purchase receipt to your email address containing a permanent download link so you can re-access your files at any time on your phone, tablet, or workshop computer.
          </p>
        </div>
      )
    },
    safety: {
      title: 'Woodworking Safety Disclaimer',
      icon: AlertTriangle,
      body: (
        <div className="space-y-4 text-xs sm:text-sm text-[#474034] leading-relaxed">
          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 font-medium">
            ⚠️ Safety is the woodworker's #1 responsibility. Always read and observe tool manufacturer manuals.
          </div>
          <p>
            Woodworking with power tools, sharp hand tools, and heavy timber involves inherent risks. When building any project from TimberPlanStudio plans:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Always wear ANSI-approved eye and ear protection.</li>
            <li>Use appropriate dust collection or an approved respirator when cutting or sanding timber.</li>
            <li>Keep blade guards, splitters, and anti-kickback pawls installed on table saws and power machinery.</li>
            <li>Never wear loose clothing, jewelry, or long untied hair near rotating spindles or blades.</li>
            <li>Never attempt cuts on workpieces that are too small to safely secure or support with push sticks.</li>
          </ul>
        </div>
      )
    }
  };

  const selected = content[policyType] || content.terms;
  const Icon = selected.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D9D1C1]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E8E2D5] bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FAF2E6] text-[#B77A43] flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-base text-[#202522]">{selected.title}</h3>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {selected.body}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FAF8F5] border-t border-[#E8E2D5] text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#202522] hover:bg-[#343D38] text-white text-xs font-semibold rounded-lg"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
