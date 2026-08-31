import React from 'react';
import { X, Check, ShieldCheck, ArrowRight, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export default function ServiceDetailModal({ service, onClose, onOpenQuote }) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl bg-dark-brown text-cream border border-gold/30 shadow-2xl overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-dark-brown-surface/90 text-cream hover:text-white border border-cream/20 backdrop-blur-md transition-all active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image Header with Gradient */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-brown via-dark-brown/60 to-transparent"></div>

          <div className="absolute bottom-6 left-6 right-6">
            <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-deep-red text-cream-100 shadow-sm">
              {service.subtitle}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-white mt-2">
              {service.title}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Overview Description */}
          <div>
            <h4 className="font-serif text-lg font-bold text-gold-light mb-2 flex items-center">
              <Sparkles className="w-4 h-4 mr-2" />
              Engineering & Fabrication Overview
            </h4>
            <p className="text-xs sm:text-sm text-cream-200 leading-relaxed font-light">
              {service.fullDesc}
            </p>
          </div>

          {/* Technical Specifications Grid / Table */}
          {service.specs && (
            <div className="p-5 sm:p-6 rounded-2xl bg-dark-brown-surface border border-dark-brown-border">
              <h4 className="font-serif text-base font-bold text-white mb-4 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-deep-red-light" />
                Technical Specifications & Standards
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                {Object.entries(service.specs).map(([key, val]) => (
                  <div key={key} className="p-3.5 rounded-xl bg-dark-brown-card border border-dark-brown-border flex flex-col justify-between">
                    <span className="text-cream-400 capitalize font-medium text-[11px]">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="font-bold text-cream mt-1 text-xs">
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Advantages List */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-3">
              Key Manufacturing Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feat, i) => (
                <div key={i} className="flex items-start space-x-2.5 text-xs text-cream-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs Bar */}
          <div className="pt-6 border-t border-dark-brown-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-xs text-cream-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Bhopal On-Site Laser Survey Included</span>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi Lakhera Enterprises, I am inquiring about technical specifications and pricing for ${service.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl text-xs font-semibold text-cream bg-emerald-700/80 hover:bg-emerald-600 border border-emerald-500/30 transition-all flex items-center justify-center flex-1 sm:flex-none"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                WhatsApp Consultation
              </a>

              <button
                onClick={() => {
                  onClose();
                  onOpenQuote(service.title);
                }}
                className="px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs text-cream-50 bg-gradient-to-r from-deep-red via-burgundy-light to-deep-red hover:from-deep-red-hover hover:to-burgundy shadow-red-glow border border-gold/30 transition-all flex items-center justify-center flex-1 sm:flex-none"
              >
                Get Formal Quote
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
