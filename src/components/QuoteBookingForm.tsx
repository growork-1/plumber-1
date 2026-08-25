import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, AlertCircle, Send, Calendar, Clock, MapPin, User, Phone, Mail, Wrench, ShieldCheck, X, Sparkles, Building 
} from 'lucide-react';
import { PLUMBING_SERVICES, COMPANY_INFO } from '../data/plumbingData';
import { QuoteFormData } from '../types';

interface QuoteBookingFormProps {
  initialServiceId?: string;
  initialNotes?: string;
  initialUrgency?: 'emergency' | 'today' | 'this_week' | 'flexible';
  onSuccessClose?: () => void;
}

export const QuoteBookingForm: React.FC<QuoteBookingFormProps> = ({
  initialServiceId = 'emergency-plumbing',
  initialNotes = '',
  initialUrgency = 'today',
  onSuccessClose
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    phone: '',
    email: '',
    serviceId: initialServiceId,
    address: '',
    zipCode: '',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: 'Morning (8:00 AM - 12:00 PM)',
    urgency: initialUrgency,
    notes: initialNotes,
    propertyType: 'residential',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  // Synchronize initial prop changes
  useEffect(() => {
    if (initialServiceId) {
      setFormData(prev => ({ ...prev, serviceId: initialServiceId }));
    }
    if (initialNotes) {
      setFormData(prev => ({ ...prev, notes: initialNotes }));
    }
    if (initialUrgency) {
      setFormData(prev => ({ ...prev, urgency: initialUrgency }));
    }
  }, [initialServiceId, initialNotes, initialUrgency]);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 2) {
      errs.fullName = 'Name must be at least 2 characters.';
    }

    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required for dispatch.';
    } else if (!phoneRegex.test(formData.phone.replace(/\s+/g, ''))) {
      errs.phone = 'Please enter a valid phone number (e.g. 555-123-4567).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Email address is required for confirmation.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!formData.address.trim()) {
      errs.address = 'Street address is required.';
    }

    if (!formData.zipCode.trim()) {
      errs.zipCode = 'ZIP code is required.';
    } else if (formData.zipCode.trim().length < 4) {
      errs.zipCode = 'Please enter a valid postal ZIP code.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable dispatch booking submission
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedId = 'PF-' + Math.floor(100000 + Math.random() * 900000);
      setConfirmationCode(generatedId);
      setSubmittedSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setSubmittedSuccess(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      serviceId: 'emergency-plumbing',
      address: '',
      zipCode: '',
      preferredDate: new Date().toISOString().split('T')[0],
      preferredTime: 'Morning (8:00 AM - 12:00 PM)',
      urgency: 'today',
      notes: '',
      propertyType: 'residential',
    });
    setErrors({});
    if (onSuccessClose) onSuccessClose();
  };

  return (
    <section id="quote-form-section" className="py-16 md:py-24 bg-slate-900 text-white relative">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/30 text-cyan-300 border border-blue-500/30 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fast & Free • 0 Obligation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Request a Free Plumbing Quote <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-sky-200">
              Or Priority Booking
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            Fill in the details below. Our master dispatch team responds in 10 minutes or less with upfront pricing and confirmed scheduling.
          </p>
        </div>

        {/* Main Form Container */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
          
          {submittedSuccess ? (
            /* Submission Success State */
            <div className="text-center py-8 sm:py-12 space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/50 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                  Quote Request Confirmed
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Thank You, {formData.fullName}!
                </h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm sm:text-base">
                  Your booking request has been securely assigned to our local dispatch queue.
                </p>
              </div>

              <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-5 text-left space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800 text-xs">
                  <span className="text-slate-400">Reference Number:</span>
                  <span className="font-mono font-black text-cyan-300 text-sm">{confirmationCode}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Service:</span>
                  <span className="font-bold text-white">
                    {PLUMBING_SERVICES.find(s => s.id === formData.serviceId)?.title || 'Plumbing Service'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Scheduled Date:</span>
                  <span className="font-bold text-white">{formData.preferredDate} ({formData.preferredTime})</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Address:</span>
                  <span className="font-bold text-white truncate max-w-[200px]">{formData.address}, {formData.zipCode}</span>
                </div>
              </div>

              <div className="p-4 bg-blue-950/70 border border-blue-800 rounded-xl text-xs text-blue-200 max-w-md mx-auto">
                📱 We have sent an SMS & email confirmation to <strong>{formData.phone}</strong>. A dispatcher will call you shortly to confirm technician arrival!
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow"
                >
                  Call Dispatcher Now ({COMPANY_INFO.phone})
                </a>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            /* Active Interactive Booking Form */
            <form onSubmit={handleSubmit} className="space-y-6" id="quote-booking-form">
              
              {/* Top Urgency Selector */}
              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-3">
                  Service Urgency Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'emergency', label: '🚨 24/7 Emergency', desc: 'Arrive in 30-45 mins' },
                    { id: 'today', label: '⚡ Today', desc: 'Same-day priority' },
                    { id: 'this_week', label: '📅 This Week', desc: 'Convenient slot' },
                    { id: 'flexible', label: '💬 Consultation', desc: 'Planning / remodel' },
                  ].map((urg) => (
                    <button
                      key={urg.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, urgency: urg.id as any })}
                      className={`p-3 rounded-xl text-left transition-all cursor-pointer ${
                        formData.urgency === urg.id
                          ? urg.id === 'emergency'
                            ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 ring-2 ring-red-400'
                            : 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 ring-2 ring-blue-400'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-extrabold leading-tight">{urg.label}</div>
                      <div className="text-[10px] opacity-80 mt-0.5 leading-tight">{urg.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-blue-400" />
                    <span>Your Full Name *</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: '' });
                    }}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full px-4 py-3 bg-slate-900 rounded-xl border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.fullName ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-800'
                    }`}
                    id="quote-fullname-input"
                  />
                  {errors.fullName && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.fullName}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    <span>Phone Number (For Dispatch) *</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    placeholder="e.g. (555) 000-0000"
                    className={`w-full px-4 py-3 bg-slate-900 rounded-xl border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-800'
                    }`}
                    id="quote-phone-input"
                  />
                  {errors.phone && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.phone}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="e.g. sarah@example.com"
                    className={`w-full px-4 py-3 bg-slate-900 rounded-xl border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-800'
                    }`}
                    id="quote-email-input"
                  />
                  {errors.email && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
                </div>

                {/* Service Needed Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-blue-400" />
                    <span>Service Needed *</span>
                  </label>
                  <select
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    id="quote-service-select"
                  >
                    {PLUMBING_SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.startingPrice})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Street Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    <span>Street Address *</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={(e) => {
                      setFormData({ ...formData, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: '' });
                    }}
                    placeholder="e.g. 742 Evergreen Terrace"
                    className={`w-full px-4 py-3 bg-slate-900 rounded-xl border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.address ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-800'
                    }`}
                    id="quote-address-input"
                  />
                  {errors.address && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.address}</p>}
                </div>

                {/* ZIP Code & Property Type */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={(e) => {
                        setFormData({ ...formData, zipCode: e.target.value });
                        if (errors.zipCode) setErrors({ ...errors, zipCode: '' });
                      }}
                      placeholder="e.g. 10001"
                      className={`w-full px-4 py-3 bg-slate-900 rounded-xl border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.zipCode ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-800'
                      }`}
                      id="quote-zipcode-input"
                    />
                    {errors.zipCode && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.zipCode}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Property
                    </label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                      className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="residential">Residential Home</option>
                      <option value="commercial">Commercial Building</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    id="quote-date-input"
                  />
                </div>

                {/* Preferred Time Window */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span>Preferred Time Window</span>
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    id="quote-time-select"
                  >
                    <option value="Morning (8:00 AM - 12:00 PM)">Morning (8:00 AM - 12:00 PM)</option>
                    <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                    <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
                    <option value="Immediate Emergency Dispatch">Immediate Emergency Dispatch (Next 30 Mins)</option>
                  </select>
                </div>

              </div>

              {/* Message / Description of Issue */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Describe Your Problem or Work Needed (Optional)
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Water is backing up in the shower and kitchen sink when the washing machine runs..."
                  className="w-full px-4 py-3 bg-slate-900 rounded-xl border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="quote-notes-textarea"
                />
              </div>

              {/* Trust Badge Bar & Submit Button */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Your information is strictly private. We never share your data.</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 active:scale-[0.98] text-white rounded-xl font-extrabold text-sm sm:text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  id="quote-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending To Dispatch...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Request & Get Free Quote</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
