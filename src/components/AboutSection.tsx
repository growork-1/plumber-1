import React from 'react';
import { ShieldCheck, Award, HeartHandshake, CheckCircle2, Clock, Calendar, Star, Users, Wrench } from 'lucide-react';
import { STATS, COMPANY_INFO } from '../data/plumbingData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Real Imagery & Experience Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative back accent */}
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-100 rounded-3xl -z-10 transform -rotate-3" />
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-cyan-100 rounded-3xl -z-10 transform rotate-3" />

              {/* Main Team Image */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80"
                  alt="ProFlow Master Plumber installing precision copper and PEX piping systems"
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Floating Badge in corner */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-blue-900 text-white p-5 rounded-2xl shadow-xl border border-blue-700 max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0">
                    <Award className="w-6 h-6 text-amber-300" />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold leading-tight">Master Plumber</div>
                    <div className="text-xs text-blue-200">Certified & State Licensed</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Story & Commitments */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-wider border border-blue-200">
              <HeartHandshake className="w-4 h-4 text-blue-600" />
              <span>About ProFlow Plumbing</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              A Plumbing Company Built on <br />
              <span className="text-blue-600">Integrity, Speed & True Craft</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Founded over a decade ago with a single mission: to end the frustration of unreliable contractors, hidden overtime charges, and sloppy repairs. ProFlow Plumbing brings master-level craftsmanship directly to your doorstep.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether responding to a 2:00 AM basement flood or planning a complete whole-house repiping project, our team treats your home with the utmost respect. We wear shoe covers, protect your flooring, explain your options clearly without aggressive upselling, and stand behind every wrench turn with an ironclad warranty.
            </p>

            {/* Core Commitments List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">Upfront Flat-Rate Quotes</h4>
                  <p className="text-[11px] text-slate-500">You approve the exact price before we start.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">Clean Home Promise</h4>
                  <p className="text-[11px] text-slate-500">Floor tarps, booties, and spotlessly cleaned work areas.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">Fully Stocked Vans</h4>
                  <p className="text-[11px] text-slate-500">95% of repairs resolved on the very first visit.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">100% Guaranteed Labor</h4>
                  <p className="text-[11px] text-slate-500">1-year warranty on all workmanship and repairs.</p>
                </div>
              </div>
            </div>

            {/* Statistics Bar (Required by prompt) */}
            <div className="pt-6 border-t border-slate-200">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {STATS.map((st) => (
                  <div key={st.id} className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 text-center">
                    <div className="text-2xl sm:text-3xl font-extrabold text-blue-700">{st.value}</div>
                    <div className="text-xs font-bold text-slate-900 mt-0.5">{st.label}</div>
                    <div className="text-[10px] text-slate-500">{st.subtext}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
