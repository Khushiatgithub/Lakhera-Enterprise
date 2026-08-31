import React from 'react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { Phone, Mail, MapPin, MessageSquare, ArrowUp, Shield } from 'lucide-react';

export default function Footer({ onOpenQuote }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-brown-card text-cream border-t border-dark-brown-border pt-16 pb-12 relative overflow-hidden">
      {/* Top subtle golden & burgundy glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 5-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-dark-brown-border/80">
          
          {/* Col 1: Brand & Atelier Monogram (2 Cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3.5 group select-none">
              {/* Architectural Monogram Emblem */}
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-gold/40 via-deep-red/60 to-dark-brown p-[1.5px] shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-[#1F0C02] rounded-[10px] flex items-center justify-center border border-white/10 relative overflow-hidden">
                  <div className="flex items-baseline leading-none">
                    <span className="font-serif text-2xl font-black text-cream tracking-tight">L</span>
                    <span className="font-serif text-2xl font-black text-deep-red-light -ml-1">E</span>
                  </div>
                </div>
              </div>

              {/* Typography Lockup */}
              <div className="flex flex-col text-left">
                <div className="flex items-center space-x-2">
                  <span className="font-serif text-xl font-extrabold tracking-wider text-cream leading-none">
                    LAKHERA
                  </span>
                  <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-gold-light uppercase leading-none">
                    ENTERPRISES
                  </span>
                </div>
                
                <div className="flex items-center space-x-1.5 mt-1">
                  <span className="text-[9px] font-sans font-medium tracking-[0.2em] text-cream-400 uppercase leading-none">
                    Architectural Steel & Automation
                  </span>
                  <span className="text-white/30 text-[9px]">•</span>
                  <span className="text-[9px] font-sans font-bold tracking-[0.18em] text-gold-light/90 uppercase leading-none">
                    Bhopal
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-cream-300/80 leading-relaxed max-w-sm font-light">
              Bhopal's premier architectural metal fabrication studio for high-tensile Automatic Rolling Shutters, genuine Maxwell Motor Drives, GI Door Frames, and bespoke CNC Fiber Laser Cut Luxury Gates.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappDefaultMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-semibold text-cream bg-emerald-700/60 hover:bg-emerald-600 border border-emerald-500/40 transition-all flex items-center shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                WhatsApp Desk
              </a>

              <button
                onClick={onOpenQuote}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-cream-50 bg-gradient-to-r from-deep-red to-burgundy hover:from-deep-red-hover hover:to-burgundy-light shadow-red-glow border border-gold/30 transition-all"
              >
                Get Quote
              </button>
            </div>
          </div>

          {/* Col 2: Services Catalog */}
          <div>
            <h5 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-4">
              Disciplines
            </h5>
            <ul className="space-y-2 text-xs text-cream-300">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-gold-light transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h5 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-4">
              Navigation
            </h5>
            <ul className="space-y-2 text-xs text-cream-300">
              <li><a href="#home" className="hover:text-gold-light transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-gold-light transition-colors">Services & Specs</a></li>
              <li><a href="#projects" className="hover:text-gold-light transition-colors">Masonry Portfolio</a></li>
              <li><a href="#estimator" className="hover:text-gold-light transition-colors">Cost Estimator</a></li>
              <li><a href="#why-us" className="hover:text-gold-light transition-colors">Why Choose Us</a></li>
              <li><a href="#about" className="hover:text-gold-light transition-colors">About Studio</a></li>
              <li><a href="#contact" className="hover:text-gold-light transition-colors">Contact & Workshop</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Workshop */}
          <div>
            <h5 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-4">
              Bhopal Atelier
            </h5>
            <div className="space-y-3 text-xs text-cream-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-deep-red-light shrink-0 mt-0.5" />
                <span>Sector-A, Govindpura Industrial Area, Bhopal, MP 462023</span>
              </div>

              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-deep-red-light shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-white font-medium">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-deep-red-light shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </div>

              <div className="pt-2 text-[10px] text-cream-400 uppercase tracking-wider font-semibold">
                100% Jindal & Tata Certified Prime Steel
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-400 gap-4">
          <div>
            © {new Date().getFullYear()} Lakhera Enterprises Bhopal. Architectural Steel, Maxwell Automation & CNC Laser Studio.
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-dark-brown-surface text-cream hover:text-white border border-dark-brown-border hover:border-gold/40 transition-all flex items-center text-xs"
            >
              <ArrowUp className="w-3.5 h-3.5 mr-1" />
              Top of Page
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
