import React, { useState } from 'react';
import { 
  Flame, Waves, Droplet, Zap, Wrench, Bath, Utensils, ShieldAlert, CircleAlert, Sparkles,
  ArrowRight, Check, Clock, Phone, Info
} from 'lucide-react';
import { PLUMBING_SERVICES, COMPANY_INFO } from '../data/plumbingData';
import { PlumbingService } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  onOpenQuote: (serviceId?: string) => void;
}

// Icon mapper helper
const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Flame': return <Flame className="w-5 h-5 text-red-500" />;
    case 'Waves': return <Waves className="w-5 h-5 text-cyan-500" />;
    case 'Droplet': return <Droplet className="w-5 h-5 text-blue-500" />;
    case 'Zap': return <Zap className="w-5 h-5 text-amber-500" />;
    case 'Wrench': return <Wrench className="w-5 h-5 text-indigo-500" />;
    case 'Bath': return <Bath className="w-5 h-5 text-teal-500" />;
    case 'Utensils': return <Utensils className="w-5 h-5 text-orange-500" />;
    case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-purple-500" />;
    case 'CircleAlert': return <CircleAlert className="w-5 h-5 text-rose-500" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5 text-sky-500" />;
    default: return <Wrench className="w-5 h-5 text-blue-500" />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuote }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<PlumbingService | null>(null);

  const categories = [
    { id: 'all', label: 'All Services (10)' },
    { id: 'emergency', label: '🚨 Emergency' },
    { id: 'repair', label: '🔧 Repairs & Detection' },
    { id: 'installation', label: '⚡ Installations & Heaters' },
    { id: 'drain-sewer', label: '🌊 Drains & Sewer' },
  ];

  const filteredServices = activeCategory === 'all' 
    ? PLUMBING_SERVICES 
    : PLUMBING_SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50 relative">
      {/* Modal for detailed service view */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(id) => {
          onOpenQuote(id);
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <span>Expert Plumbing Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Complete Plumbing Services <br className="hidden sm:inline" />
            <span className="text-blue-600">Tailored to Your Home</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            From routine fixture updates to high-pressure emergency hydro-jetting and midnight leak fixes, our certified plumbers arrive fully equipped to solve any plumbing challenge.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid (All 10 services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`group relative bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                service.isEmergency 
                  ? 'border-red-200 ring-2 ring-red-500/20' 
                  : 'border-slate-200/80 hover:border-blue-300'
              }`}
            >
              {/* Image Preview Header */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                {/* Badges on top of image */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md flex items-center justify-center shadow-md">
                    {getServiceIcon(service.iconName)}
                  </div>
                  {service.isEmergency ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase bg-red-600 text-white shadow-md flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      24/7 Fast Dispatch
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/80 text-white backdrop-blur-md">
                      {service.estimatedTime}
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="text-lg font-bold leading-snug drop-shadow-sm group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Feature highlights */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    {service.features.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing and Action Buttons */}
                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Starting at</span>
                    <span className="font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                      {service.startingPrice}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                    
                    <button
                      onClick={() => onOpenQuote(service.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Emergency Help Banner Under Services */}
        <div className="mt-14 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/80 text-white text-xs font-bold uppercase tracking-wider">
              <span>Unsure Which Service You Need?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Speak directly with an on-duty master plumber right now.
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              We provide free troubleshooting over the phone and can guide you through shutting off your main valve in an emergency.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-sm shadow-lg shadow-red-600/30 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call {COMPANY_INFO.phone}</span>
            </a>
            <button
              onClick={() => onOpenQuote()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm shadow cursor-pointer"
            >
              <span>Request Free Callback</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
