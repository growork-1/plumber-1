import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, Clock, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/plumbingData';

interface InteractiveCostEstimatorProps {
  onApplyEstimateToQuote: (data: { serviceId: string; urgency: 'emergency' | 'today' | 'this_week' | 'flexible'; notes: string }) => void;
}

export const InteractiveCostEstimator: React.FC<InteractiveCostEstimatorProps> = ({ onApplyEstimateToQuote }) => {
  const [selectedIssue, setSelectedIssue] = useState<string>('drain-cleaning');
  const [selectedUrgency, setSelectedUrgency] = useState<'emergency' | 'today' | 'this_week'>('today');
  const [propertyType, setPropertyType] = useState<'residential' | 'commercial'>('residential');

  const issues = [
    { id: 'drain-cleaning', label: 'Clogged Drain / Toilet', baseMin: 99, baseMax: 220, time: '1 - 2 hrs', serviceId: 'drain-cleaning' },
    { id: 'emergency-leak', label: 'Active Water Leak / Burst Pipe', baseMin: 149, baseMax: 350, time: '30-45 min dispatch', serviceId: 'emergency-plumbing' },
    { id: 'water-heater', label: 'Water Heater Repair / Replace', baseMin: 180, baseMax: 1200, time: '2 - 4 hrs', serviceId: 'water-heater' },
    { id: 'faucet-fixtures', label: 'Faucet / Fixture Installation', baseMin: 110, baseMax: 250, time: '1 - 2 hrs', serviceId: 'faucet-fixtures' },
    { id: 'sewer-line', label: 'Sewer Line / Tree Roots', baseMin: 220, baseMax: 650, time: '2 - 6 hrs', serviceId: 'sewer-line' },
    { id: 'repiping', label: 'PEX Repiping / Low Pressure', baseMin: 350, baseMax: 1800, time: '1 - 2 days', serviceId: 'pipe-repair' },
  ];

  const currentIssue = issues.find(i => i.id === selectedIssue) || issues[0];

  // Multiplier logic
  let urgencyMultiplier = 1.0;
  if (selectedUrgency === 'emergency') urgencyMultiplier = 1.25;
  if (selectedUrgency === 'this_week') urgencyMultiplier = 0.95;

  const propertyMultiplier = propertyType === 'commercial' ? 1.2 : 1.0;

  const calculatedMin = Math.round(currentIssue.baseMin * urgencyMultiplier * propertyMultiplier);
  const calculatedMax = Math.round(currentIssue.baseMax * urgencyMultiplier * propertyMultiplier);

  const handleBookEstimate = () => {
    const summaryNote = `Calculated Estimate: $${calculatedMin} - $${calculatedMax} (${currentIssue.label} for ${propertyType} property). Urgency: ${selectedUrgency}.`;
    onApplyEstimateToQuote({
      serviceId: currentIssue.serviceId,
      urgency: selectedUrgency,
      notes: summaryNote
    });
  };

  return (
    <section id="estimator" className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-2xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Info & Selector Columns */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5" />
                <span>Instant Transparent Cost Calculator</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Get an Instant Plumbing Estimate <br className="hidden sm:inline" />
                <span className="text-cyan-300">Before You Book</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                We believe in 100% upfront flat-rate transparency. Select your issue and urgency level below to see our typical price range before a technician arrives.
              </p>

              {/* Step 1: Issue Type */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Step 1: Select Your Plumbing Issue
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {issues.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIssue(item.id)}
                      className={`p-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between cursor-pointer ${
                        selectedIssue === item.id
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-2 ring-blue-400'
                          : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 border border-slate-700'
                      }`}
                    >
                      <span className="truncate pr-2">{item.label}</span>
                      {selectedIssue === item.id && <Check className="w-4 h-4 text-cyan-300 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 & 3: Urgency and Property Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                    Step 2: Urgency Level
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700">
                    <button
                      type="button"
                      onClick={() => setSelectedUrgency('emergency')}
                      className={`py-2 px-1 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        selectedUrgency === 'emergency' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      🚨 24/7 Fast
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedUrgency('today')}
                      className={`py-2 px-1 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        selectedUrgency === 'today' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedUrgency('this_week')}
                      className={`py-2 px-1 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        selectedUrgency === 'this_week' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      This Week
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                    Step 3: Property Type
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700">
                    <button
                      type="button"
                      onClick={() => setPropertyType('residential')}
                      className={`py-2 px-2 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        propertyType === 'residential' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      🏠 Home / Apt
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyType('commercial')}
                      className={`py-2 px-2 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        propertyType === 'commercial' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      🏢 Commercial
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Calculation Result Box */}
            <div className="lg:col-span-5">
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-6 backdrop-blur-md shadow-xl">
                
                <div className="flex items-center justify-between border-b border-slate-700 pb-4">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold uppercase">Estimated Range</span>
                    <h3 className="text-lg font-bold text-white">{currentIssue.label}</h3>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      0 Hidden Fees
                    </span>
                  </div>
                </div>

                {/* Big Price Range Display */}
                <div className="text-center py-2 bg-slate-900/60 rounded-xl border border-slate-700/50">
                  <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-blue-200">
                    ${calculatedMin} – ${calculatedMax}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Typical Job Time: {currentIssue.time}</span>
                  </div>
                </div>

                {/* Estimate Inclusions */}
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Includes certified on-site diagnostic & tool readiness</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>1-Year Workmanship Warranty included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Shoe covers & clean work area promise</span>
                  </div>
                </div>

                {/* CTA to lock in quote */}
                <button
                  type="button"
                  onClick={handleBookEstimate}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all hover:shadow-xl cursor-pointer"
                  id="estimator-apply-btn"
                >
                  <span>Lock in Free Estimate & Book</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-[11px] text-center text-slate-400">
                  * Final quote confirmed in writing on-site before any wrench is turned.
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
