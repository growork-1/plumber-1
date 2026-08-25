import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, FileText, ChevronUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/plumbingData';

interface FloatingActionsProps {
  onOpenQuote: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenQuote }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll to Top Button (Desktop/Tablet) */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 p-3 rounded-full bg-slate-900/90 text-white hover:bg-slate-900 shadow-xl border border-slate-700 backdrop-blur-md transition-all hover:-translate-y-1 cursor-pointer hidden sm:flex items-center justify-center"
          aria-label="Scroll to top of page"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Mobile Bottom Call/WhatsApp Conversion Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-slate-950/95 border-t border-slate-800 p-2.5 backdrop-blur-lg shadow-2xl flex items-center gap-2">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex-1 py-3 px-3 rounded-xl bg-red-600 active:bg-red-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md"
          id="floating-mobile-call"
        >
          <Phone className="w-4 h-4 animate-bounce" />
          <span>Call 24/7 Now</span>
        </a>

        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=Hello%20ProFlow%20Plumbing,%20I%20need%20assistance.`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3 px-3.5 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
          id="floating-mobile-whatsapp"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={onOpenQuote}
          className="py-3 px-3.5 rounded-xl bg-blue-600 active:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
          id="floating-mobile-quote"
        >
          <FileText className="w-4 h-4" />
          <span>Quote</span>
        </button>
      </div>
    </>
  );
};
