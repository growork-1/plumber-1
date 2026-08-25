import React from 'react';
import { Phone, MessageSquare, AlertCircle, Clock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/plumbingData';

interface EmergencyCTAProps {
  onOpenQuote: (serviceId?: string) => void;
}

export const EmergencyCTA: React.FC<EmergencyCTAProps> = ({ onOpenQuote }) => {
  return (
    <section id="emergency" className="relative overflow-hidden bg-gradient-to-r from-red-950 via-slate-900 to-red-950 text-white py-16 md:py-20 border-y-4 border-red-600">
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Urgent Headline & Instructions */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider animate-pulse">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>Priority 24/7 Emergency Line</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Need a Plumber Right Now? <br />
              <span className="text-red-400">Don't Let Water Damage Your Home.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Burst water lines, overflowing toilets, or flooded basements require immediate master intervention. Our emergency response vans are loaded with replacement valves, PEX piping, and hydro pumps.
            </p>

            {/* Quick 3-Step Emergency Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-red-500/30">
                <div className="text-red-400 font-extrabold text-xs uppercase mb-1">Step 1</div>
                <div className="text-xs text-slate-200 font-semibold">Shut off your main water valve immediately.</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-red-500/30">
                <div className="text-red-400 font-extrabold text-xs uppercase mb-1">Step 2</div>
                <div className="text-xs text-slate-200 font-semibold">Call our direct emergency line below.</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-red-500/30">
                <div className="text-red-400 font-extrabold text-xs uppercase mb-1">Step 3</div>
                <div className="text-xs text-slate-200 font-semibold">Technician arrives in 30-45 minutes.</div>
              </div>
            </div>

          </div>

          {/* Right: Big Conversion Action Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900/95 border-2 border-red-500/40 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-md text-center space-y-5">
              
              <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Live Dispatchers Standing By</span>
              </div>

              {/* Huge Call Button */}
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-lg sm:text-xl shadow-xl shadow-red-600/40 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]"
                id="emergency-cta-call-btn"
              >
                <Phone className="w-6 h-6 animate-bounce" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-red-100 tracking-wider">Emergency Line (24/7)</div>
                  <div className="leading-tight">{COMPANY_INFO.phone}</div>
                </div>
              </a>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=EMERGENCY:%20I%20have%20an%20urgent%20plumbing%20crisis%20and%20need%20a%20technician%20right%20away.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                id="emergency-cta-whatsapp-btn"
              >
                <MessageSquare className="w-5 h-5" />
                <span>WhatsApp Us For Immediate Help</span>
              </a>

              {/* Non-emergency quote button */}
              <div className="pt-2">
                <button
                  onClick={() => onOpenQuote('emergency-plumbing')}
                  className="text-xs text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Or submit online emergency dispatch request
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-red-400" />
                  30-Min Avg Dispatch
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  Licensed & Insured
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
