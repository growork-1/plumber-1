import React from 'react';
import { Phone, ShieldCheck, Clock, Award, Star, CheckCircle2, ArrowRight, MessageSquare, Wrench, Droplets, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/plumbingData';

interface HeroProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-10 pb-16 md:pt-16 md:pb-24">
      {/* Background Decorative Lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* 24/7 Emergency Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-900/70 border border-blue-400/30 backdrop-blur-md shadow-inner text-blue-200 text-xs sm:text-sm font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-white font-bold">24/7 Emergency Plumbing</span>
              <span className="text-blue-300">•</span>
              <span className="text-cyan-300">Fast 30-Min Local Arrival</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Reliable Plumbing Services, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-sky-200">
                When You Need Them
              </span>
            </h1>

            {/* Short Supporting Text */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Burst pipes, water heater breakdowns, or severe drain clogs? Our master licensed plumbers arrive on time with fully equipped vans. Upfront fixed pricing, 100% satisfaction guarantee.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-base font-extrabold text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 active:scale-[0.98] shadow-lg shadow-red-600/30 transition-all hover:shadow-xl hover:shadow-red-600/40"
                id="hero-call-now-btn"
              >
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-white animate-bounce" />
                </div>
                <div className="text-left">
                  <div className="text-[11px] uppercase tracking-wider font-semibold opacity-90">Call 24/7 Now</div>
                  <div className="text-base font-black leading-tight">{COMPANY_INFO.phone}</div>
                </div>
              </a>

              <button
                onClick={() => onOpenQuote()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold text-slate-900 bg-white hover:bg-slate-100 active:scale-[0.98] shadow-lg shadow-white/10 transition-all hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                id="hero-get-quote-btn"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20ProFlow%20Plumbing,%20I%20need%20a%20quote%20or%20urgent%20service.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-4 rounded-xl text-sm font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 transition-all"
                id="hero-whatsapp-btn"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Trust Indicators Bar */}
            <div className="pt-6 border-t border-slate-800/80">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-900/80 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">Licensed & Insured</div>
                    <div className="text-[11px] text-slate-400 leading-tight">Lic #MP-84920</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-900/80 border border-blue-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">Fast Response</div>
                    <div className="text-[11px] text-slate-400 leading-tight">Under 45-Min Avg</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-900/80 border border-blue-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">Experienced Pros</div>
                    <div className="text-[11px] text-slate-400 leading-tight">10+ Yrs Master Plumbers</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-900/80 border border-blue-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">Satisfaction 100%</div>
                    <div className="text-[11px] text-slate-400 leading-tight">Parts & Labor Warranty</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual & Floating Trust Proof Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-md opacity-30 group-hover:opacity-100 transition duration-1000"></div>

              {/* Main Photo Card */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=1000&q=80"
                  alt="Certified ProFlow Plumber diagnosing residential water lines with modern tools"
                  className="w-full h-[360px] sm:h-[440px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient shade over bottom of image */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

                {/* Overlaid Badges */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                      PF
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Master Plumber On Duty</div>
                      <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        Dispatched in Real Time
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-amber-400 flex items-center justify-end gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      4.9 / 5.0
                    </div>
                    <div className="text-[10px] text-slate-400">400+ Verified Reviews</div>
                  </div>
                </div>
              </div>

              {/* Floating Social Proof Card 1 (Top Right) */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-slate-900/95 border border-slate-700 p-3 rounded-xl shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">1,250+ Jobs Done</div>
                  <div className="text-[10px] text-slate-400">0 Leaks Left Unsolved</div>
                </div>
              </div>

              {/* Floating Social Proof Card 2 (Bottom Left) */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-slate-900/95 border border-slate-700 p-3 rounded-xl shadow-xl backdrop-blur-md hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Upfront Flat-Rate</div>
                  <div className="text-[10px] text-slate-400">No Hidden Overtime Fees</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
