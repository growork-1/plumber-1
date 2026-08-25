import React from 'react';
import { 
  Phone, Mail, MapPin, MessageSquare, ShieldCheck, Droplet, Wrench, ArrowUpRight, Heart 
} from 'lucide-react';
import { COMPANY_INFO, PLUMBING_SERVICES } from '../data/plumbingData';

interface FooterProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-3 group inline-flex">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white shadow-md shadow-blue-900/30">
                <div className="relative">
                  <Droplet className="w-6 h-6 text-cyan-300 fill-cyan-400/30" />
                  <Wrench className="w-3.5 h-3.5 text-white absolute -bottom-1 -right-1" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl text-white tracking-tight">
                  ProFlow <span className="text-blue-500">Plumbing</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  24/7 Master Plumbers
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Your trusted licensed plumbing professionals. Delivering 24/7 emergency dispatch, drain unclogging, tankless water heater installations, and slab leak detection with guaranteed upfront pricing.
            </p>

            <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-xs space-y-1">
              <div className="flex items-center gap-2 text-white font-bold">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>Certified & Insured Contractor</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                License: {COMPANY_INFO.licenseNumber} • {COMPANY_INFO.insuranceCoverage}
              </p>
            </div>
          </div>

          {/* Col 2: Plumbing Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Plumbing Services
            </h4>
            <ul className="space-y-2 text-xs">
              {PLUMBING_SERVICES.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => onOpenQuote(s.id)}
                    className="hover:text-cyan-300 transition-colors text-left flex items-center gap-1 cursor-pointer"
                  >
                    <span>{s.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-white transition-colors">Services Directory</a></li>
              <li><a href="#estimator" className="hover:text-white transition-colors">Cost Estimator</a></li>
              <li><a href="#why-choose-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Our Team</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Work Gallery</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Customer Reviews</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact & Coverage</a></li>
            </ul>
          </div>

          {/* Col 4: 24/7 Emergency Dispatch */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              24/7 Emergency Hotline
            </h4>
            
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="p-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-sm block text-center shadow-lg transition-all"
            >
              <div className="text-[10px] uppercase tracking-wider font-semibold opacity-90">Call Anytime (24/7)</div>
              <div className="text-base font-black">{COMPANY_INFO.phone}</div>
            </a>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">{COMPANY_INFO.email}</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>

            <button
              onClick={() => onOpenQuote()}
              className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs border border-slate-700 cursor-pointer"
            >
              Request a Free Online Quote
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Local Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. Master Plumber Lic #{COMPANY_INFO.licenseNumber.split('/')[0].trim()}.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400">Emergency Plumber Near Me</span>
            <span>•</span>
            <span className="hover:text-slate-400">Drain Cleaning Specialist</span>
            <span>•</span>
            <span className="hover:text-slate-400">24/7 Water Heater Repair</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
