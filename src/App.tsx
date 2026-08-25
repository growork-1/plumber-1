import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { InteractiveCostEstimator } from './components/InteractiveCostEstimator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { WorkGallery } from './components/WorkGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { EmergencyCTA } from './components/EmergencyCTA';
import { QuoteBookingForm } from './components/QuoteBookingForm';
import { ContactSection } from './components/ContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  const [targetServiceId, setTargetServiceId] = useState<string>('emergency-plumbing');
  const [formNotes, setFormNotes] = useState<string>('');
  const [formUrgency, setFormUrgency] = useState<'emergency' | 'today' | 'this_week' | 'flexible'>('today');

  const handleOpenQuote = (serviceId?: string) => {
    if (serviceId) {
      setTargetServiceId(serviceId);
    }
    const formElement = document.getElementById('quote-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimate = (data: { serviceId: string; urgency: 'emergency' | 'today' | 'this_week' | 'flexible'; notes: string }) => {
    setTargetServiceId(data.serviceId);
    setFormUrgency(data.urgency);
    setFormNotes(data.notes);
    const formElement = document.getElementById('quote-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white pb-14 sm:pb-0">
      {/* Top Header & Sticky Navigation */}
      <Header onOpenQuote={handleOpenQuote} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* 2. Trust Credentials Bar */}
        <TrustBar />

        {/* 3. All 10 Services Section */}
        <ServicesSection onOpenQuote={handleOpenQuote} />

        {/* 4. Interactive Transparent Cost Estimator */}
        <InteractiveCostEstimator onApplyEstimateToQuote={handleApplyEstimate} />

        {/* 5. Why Choose Us Section */}
        <WhyChooseUs />

        {/* 6. About Us Section with Key Statistics */}
        <AboutSection />

        {/* 7. Work Gallery Showcase */}
        <WorkGallery />

        {/* 8. Customer Reviews & Ratings */}
        <ReviewsSection />

        {/* 9. High-Impact Emergency Plumbing CTA */}
        <EmergencyCTA onOpenQuote={handleOpenQuote} />

        {/* 10. Quote & Priority Booking Form */}
        <QuoteBookingForm
          initialServiceId={targetServiceId}
          initialNotes={formNotes}
          initialUrgency={formUrgency}
        />

        {/* 11. Contact & Service Area Coverage Map */}
        <ContactSection />

        {/* 12. FAQ Section */}
        <FAQSection onOpenQuote={handleOpenQuote} />
      </main>

      {/* Footer */}
      <Footer onOpenQuote={handleOpenQuote} />

      {/* Floating Call & WhatsApp Conversion Actions for Mobile */}
      <FloatingActions onOpenQuote={() => handleOpenQuote()} />
    </div>
  );
}

export default App;
