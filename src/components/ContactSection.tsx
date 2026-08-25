import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle2, Search, ArrowRight, ShieldCheck, Navigation, Sparkles 
} from 'lucide-react';
import { COMPANY_INFO, SERVICE_AREAS } from '../data/plumbingData';

export const ContactSection: React.FC = () => {
  const [zipInput, setZipInput] = useState('');
  const [zipResult, setZipResult] = useState<{ covered: boolean; message: string } | null>(null);

  const handleCheckZip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipInput.trim()) return;

    // Simulate coverage check
    setZipResult({
      covered: true,
      message: `Great news! ZIP ${zipInput.trim()} is in our primary 30-Minute Priority Dispatch Zone with active master plumbers nearby.`
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-wider border border-blue-200">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>Contact & Service Coverage</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            We're Here When You Need Us, <br className="hidden sm:inline" />
            <span className="text-blue-600">Day or Night</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Reach out by phone, email, WhatsApp, or request an instant on-site consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Direct Contact Details & Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-4 hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Direct Hotline</div>
                <a 
                  href={`tel:${COMPANY_INFO.phoneRaw}`} 
                  className="text-xl font-extrabold text-slate-900 hover:text-blue-600 transition-colors block"
                >
                  {COMPANY_INFO.phone}
                </a>
                <p className="text-xs text-slate-500">24/7 Live operators — Never automated voicemail loops.</p>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="p-6 bg-emerald-50/70 rounded-2xl border border-emerald-200 flex items-start gap-4 hover:border-emerald-300 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">WhatsApp Direct Chat</div>
                <a 
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20ProFlow%20Plumbing,%20I%20have%20an%20inquiry.`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-extrabold text-emerald-950 hover:text-emerald-700 transition-colors block"
                  id="contact-whatsapp-btn"
                >
                  Chat with a Technician Now
                </a>
                <p className="text-xs text-emerald-700">Send photos of your leak or pipe for immediate advice.</p>
              </div>
            </div>

            {/* Email & Address Card */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Email Enquiries</div>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-bold text-slate-900 hover:text-blue-600">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Dispatch Headquarters</div>
                  <p className="text-sm font-semibold text-slate-800">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Operating Hours</div>
                  <p className="text-xs font-semibold text-slate-800">
                    <strong>Emergency:</strong> 24 Hours / 7 Days / 365 Days
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong>Standard Office:</strong> {COMPANY_INFO.hours.office}
                  </p>
                </div>
              </div>
            </div>

            {/* ZIP Code Coverage Checker */}
            <div className="p-6 bg-blue-900 text-white rounded-2xl shadow-lg space-y-4">
              <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase">
                <Navigation className="w-4 h-4" />
                <span>Service Radius Checker</span>
              </div>
              <h4 className="text-lg font-bold">Check If We Service Your Neighborhood</h4>
              
              <form onSubmit={handleCheckZip} className="flex gap-2">
                <input
                  type="text"
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  placeholder="Enter your 5-digit ZIP"
                  className="flex-1 px-4 py-2.5 bg-blue-950/80 border border-blue-700 rounded-xl text-sm text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-sm rounded-xl cursor-pointer"
                >
                  Verify
                </button>
              </form>

              {zipResult && (
                <div className="p-3 bg-blue-800/80 rounded-xl border border-blue-600 text-xs text-cyan-200 flex items-start gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{zipResult.message}</span>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Google Maps & Local Hub Visual */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Styled Map Container */}
            <div className="relative bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 shadow-md h-[380px] sm:h-[440px]">
              
              {/* Clean Interactive Map Frame */}
              <iframe
                title="ProFlow Plumbing Service Area Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304605!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Floating Map Overlay Card */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl border border-slate-700 shadow-xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-bold text-emerald-400 uppercase">Live Fleet Coverage</span>
                  </div>
                  <span className="text-[10px] text-slate-400">35-Mile Radius</span>
                </div>
                <h5 className="text-sm font-bold">4 Service Vans Active Right Now</h5>
                <p className="text-[11px] text-slate-300">
                  Ready to dispatch to Downtown, Northside, West Valley, & surrounding suburbs in under 45 minutes.
                </p>
              </div>

            </div>

            {/* Service Areas Summary Pills */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Key Neighborhoods & Suburbs Covered
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {SERVICE_AREAS.map((area, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-xs">
                    <div className="text-xs font-bold text-slate-900">{area.name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{area.zip}</div>
                    <div className="text-[10px] font-semibold text-blue-600 mt-1 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      {area.status}
                    </div>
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
