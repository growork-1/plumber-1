import React from 'react';
import { ShieldCheck, Award, ThumbsUp, DollarSign, Sparkles, CheckCircle2 } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const trustItems = [
    {
      icon: ShieldCheck,
      title: "Licensed & Insured",
      desc: "$2M Liability Protection",
      color: "text-blue-600 bg-blue-50"
    },
    {
      icon: DollarSign,
      title: "Upfront Flat Pricing",
      desc: "Zero Surprise Overtime Fees",
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      icon: Award,
      title: "Master Plumber Lead",
      desc: "10+ Years Proven Mastery",
      color: "text-amber-600 bg-amber-50"
    },
    {
      icon: Sparkles,
      title: "Clean Home Guarantee",
      desc: "Shoe Covers & Drop Cloths",
      color: "text-cyan-600 bg-cyan-50"
    },
    {
      icon: ThumbsUp,
      title: "1-Year Warranty",
      desc: "On All Parts & Labor Repairs",
      color: "text-indigo-600 bg-indigo-50"
    }
  ];

  return (
    <section className="bg-white border-y border-slate-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100 hover:bg-slate-50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 truncate">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
