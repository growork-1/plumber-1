import React from 'react';
import { 
  ShieldCheck, BadgeDollarSign, ClockAlert, Award, Sparkles, UserCheck, CheckCircle2, Phone 
} from 'lucide-react';
import { WHY_CHOOSE_US, COMPANY_INFO } from '../data/plumbingData';

// Icon mapper helper
const getWhyIcon = (iconName: string) => {
  switch (iconName) {
    case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-blue-600" />;
    case 'BadgeDollarSign': return <BadgeDollarSign className="w-6 h-6 text-emerald-600" />;
    case 'ClockAlert': return <ClockAlert className="w-6 h-6 text-red-600" />;
    case 'Award': return <Award className="w-6 h-6 text-amber-600" />;
    case 'Sparkles': return <Sparkles className="w-6 h-6 text-cyan-600" />;
    case 'UserCheck': return <UserCheck className="w-6 h-6 text-indigo-600" />;
    default: return <CheckCircle2 className="w-6 h-6 text-blue-600" />;
  }
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <span>The ProFlow Difference</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Homeowners & Businesses <br className="hidden sm:inline" />
            <span className="text-blue-600">Choose ProFlow Plumbing</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            We hold ourselves to the highest standards of punctuality, cleanliness, and plumbing mastery so you never have to worry about repeat breakdowns.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center transition-colors">
                    {getWhyIcon(item.iconName)}
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-700 uppercase tracking-wider group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-blue-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Verified ProFlow Service Standard</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Quote banner */}
        <div className="mt-12 text-center p-6 bg-blue-900 rounded-2xl text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold">Have a question about our licensing or coverage?</h4>
            <p className="text-xs sm:text-sm text-blue-200">Our customer team is always ready to share proof of insurance and certifications.</p>
          </div>
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm shadow transition-all shrink-0"
          >
            <Phone className="w-4 h-4 text-blue-600" />
            <span>Call {COMPANY_INFO.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
