import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { Menu, X, Phone, MessageSquare, ArrowRight, ChevronDown, ShieldCheck, Cpu, DoorOpen, Sparkles, Grid, Hammer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Cpu: Cpu,
  DoorOpen: DoorOpen,
  Sparkles: Sparkles,
  Grid: Grid,
  Hammer: Hammer,
};

export default function Navbar({ onOpenQuote }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsMegaOpen, setProductsMegaOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setProductsMegaOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Luxury Announcement & Hotline Strip */}
      <div className={`transition-colors duration-500 text-[11px] py-2 px-4 border-b hidden md:block z-50 ${
        isScrolled 
          ? 'bg-[#E3DCBD] text-dark-brown border-dark-brown/10' 
          : 'bg-[#180A01]/95 text-cream-200 border-white/10'
      }`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center tracking-wide">
          
          {/* Left: Direct Hotline & Location */}
          <div className="flex items-center space-x-6">
            <a 
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className={`flex items-center transition-colors group ${
                isScrolled ? 'text-dark-brown hover:text-deep-red font-semibold' : 'text-cream-200 hover:text-gold-light'
              }`}
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-deep-red group-hover:scale-110 transition-transform" />
              <span className="font-semibold tracking-wider">{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className={isScrolled ? 'text-dark-brown/20' : 'text-white/20'}>|</span>
            <span className={isScrolled ? 'text-dark-brown/75 font-medium' : 'text-cream-300/80'}>
              Habib Ganj, Bhopal • 18+ Years Architectural Fabrication
            </span>
          </div>

          {/* Center: Live Running Ticker */}
          <div className="hidden xl:flex items-center space-x-2 max-w-md overflow-hidden whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
            <span className={`font-medium text-[11px] tracking-wider uppercase ${
              isScrolled ? 'text-dark-brown/80' : 'text-cream-300'
            }`}>
              Central India's Premier Automatic Shutters & CNC Laser Gates
            </span>
          </div>

          {/* Right: Direct Desk & WhatsApp */}
          <div className="flex items-center space-x-5">
            <a 
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappDefaultMsg)}`}
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center transition-colors font-bold ${
                isScrolled ? 'text-emerald-800 hover:text-emerald-900' : 'text-emerald-400 hover:text-emerald-300'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
              WhatsApp Direct Desk
            </a>
          </div>

        </div>
      </div>

      {/* Main Luxury Sticky Navbar: Transparent initially, becomes Cream on scroll */}
      <header 
        className={`fixed top-0 md:top-[33px] left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#EDE7C7]/95 backdrop-blur-xl shadow-luxury py-3.5 border-b border-dark-brown/10 text-dark-brown' 
            : 'bg-gradient-to-b from-[#180A01]/95 via-[#180A01]/80 to-transparent py-5 text-cream'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          
          {/* Refined Luxury Brand Logo Lockup */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center space-x-3.5 group select-none"
          >
            {/* Architectural Monogram Emblem */}
            <div className={`relative w-11 h-11 rounded-2xl p-[1.5px] shadow-md transition-all duration-300 ${
              isScrolled
                ? 'bg-gradient-to-br from-deep-red via-burgundy to-dark-brown'
                : 'bg-gradient-to-br from-gold/50 via-deep-red to-dark-brown'
            }`}>
              <div className={`w-full h-full rounded-[14px] flex items-center justify-center relative overflow-hidden transition-colors ${
                isScrolled ? 'bg-[#EDE7C7] border border-dark-brown/15' : 'bg-[#1F0C02] border border-white/10'
              }`}>
                <div className="flex items-baseline leading-none">
                  <span className={`font-serif text-2xl font-black tracking-tight ${
                    isScrolled ? 'text-dark-brown' : 'text-cream'
                  }`}>L</span>
                  <span className="font-serif text-2xl font-black text-deep-red -ml-1">E</span>
                </div>
              </div>
            </div>

            {/* Typography Lockup */}
            <div className="flex flex-col text-left">
              <div className="flex items-center space-x-2">
                <span className={`font-serif text-2xl font-extrabold tracking-wider transition-colors leading-none ${
                  isScrolled ? 'text-dark-brown group-hover:text-deep-red' : 'text-cream group-hover:text-white'
                }`}>
                  LAKHERA
                </span>
                <span className={`text-[11px] font-sans font-semibold tracking-[0.2em] uppercase leading-none ${
                  isScrolled ? 'text-deep-red' : 'text-gold-light'
                }`}>
                  ENTERPRISES
                </span>
              </div>
              
              <div className="flex items-center space-x-1.5 mt-1">
                <span className={`text-[9px] font-sans font-medium tracking-[0.2em] uppercase leading-none ${
                  isScrolled ? 'text-dark-brown/70' : 'text-cream-400'
                }`}>
                  Architectural Fabrication
                </span>
                <span className={isScrolled ? 'text-dark-brown/30 text-[9px]' : 'text-white/30 text-[9px]'}>•</span>
                <span className={`text-[9px] font-sans font-bold tracking-[0.18em] uppercase leading-none ${
                  isScrolled ? 'text-deep-red' : 'text-gold-light'
                }`}>
                  Bhopal
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links with Elegant Underline Transitions */}
          <nav className={`hidden lg:flex items-center space-x-2 backdrop-blur-md rounded-full px-5 py-2 shadow-inner transition-colors duration-300 ${
            isScrolled 
              ? 'bg-[#E3DCBD]/90 border border-dark-brown/15' 
              : 'bg-[#250F03]/80 border border-white/10'
          }`}>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className={`relative px-3 py-1 text-xs font-semibold tracking-wide transition-all group/link ${
                isScrolled ? 'text-dark-brown hover:text-deep-red' : 'text-cream-200 hover:text-white'
              }`}
            >
              <span>Home</span>
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-deep-red scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left duration-300"></span>
            </a>

            {/* Services with Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setProductsMegaOpen(true)}
              onMouseLeave={() => setProductsMegaOpen(false)}
            >
              <button
                onClick={(e) => handleNavClick(e, '#services')}
                className={`relative px-3 py-1 text-xs font-semibold tracking-wide transition-all flex items-center space-x-1 group/link ${
                  isScrolled ? 'text-dark-brown hover:text-deep-red' : 'text-cream-200 hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3 h-3 opacity-70" />
                <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-deep-red scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left duration-300"></span>
              </button>

              {/* Mega Dropdown */}
              <AnimatePresence>
                {productsMegaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[720px] p-6 rounded-3xl bg-[#1C0B02]/98 border border-gold/30 shadow-2xl backdrop-blur-2xl z-50 text-left"
                  >
                    <div className="flex justify-between items-center pb-3 mb-4 border-b border-white/10">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                        Architectural Fabrication Services
                      </span>
                      <span className="text-[11px] text-cream-400">
                        100% Prime Tata / Jindal Steel & Maxwell Drives
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      {SERVICES.map((s) => {
                        const Icon = iconMap[s.icon] || ShieldCheck;
                        return (
                          <a
                            key={s.id}
                            href="#services"
                            onClick={(e) => handleNavClick(e, '#services')}
                            className="p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-gold/30 transition-all flex items-start space-x-3 group/item"
                          >
                            <div className="p-2 rounded-xl bg-dark-brown text-gold-light border border-white/10 group-hover/item:bg-deep-red group-hover/item:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-cream group-hover/item:text-white transition-colors">
                                {s.title}
                              </div>
                              <div className="text-[11px] text-cream-400/90 line-clamp-1 mt-0.5">
                                {s.subtitle}
                              </div>
                            </div>
                          </a>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-cream-300">
                      <span>Custom fabrication available for architects & builders.</span>
                      <button
                        onClick={onOpenQuote}
                        className="text-gold-light hover:underline font-semibold flex items-center"
                      >
                        Request Custom CAD Estimate →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, '#projects')}
              className={`relative px-3 py-1 text-xs font-semibold tracking-wide transition-all group/link ${
                isScrolled ? 'text-dark-brown hover:text-deep-red' : 'text-cream-200 hover:text-white'
              }`}
            >
              <span>Projects</span>
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-deep-red scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left duration-300"></span>
            </a>

            <a
              href="#estimator"
              onClick={(e) => handleNavClick(e, '#estimator')}
              className={`px-3.5 py-1 rounded-full text-xs font-bold tracking-wide transition-all ${
                isScrolled
                  ? 'bg-deep-red/10 text-deep-red border border-deep-red/30 hover:bg-deep-red/20'
                  : 'bg-burgundy/40 text-cream border border-gold/30 hover:bg-burgundy/70'
              }`}
            >
              Cost Estimator
            </a>

            <a
              href="#why-us"
              onClick={(e) => handleNavClick(e, '#why-us')}
              className={`relative px-3 py-1 text-xs font-semibold tracking-wide transition-all group/link ${
                isScrolled ? 'text-dark-brown hover:text-deep-red' : 'text-cream-200 hover:text-white'
              }`}
            >
              <span>Why Us</span>
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-deep-red scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left duration-300"></span>
            </a>

            <a
              href="#about"
              onClick={(e) => handleNavClick(e, '#about')}
              className={`relative px-3 py-1 text-xs font-semibold tracking-wide transition-all group/link ${
                isScrolled ? 'text-dark-brown hover:text-deep-red' : 'text-cream-200 hover:text-white'
              }`}
            >
              <span>About</span>
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-deep-red scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left duration-300"></span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className={`relative px-3 py-1 text-xs font-semibold tracking-wide transition-all group/link ${
                isScrolled ? 'text-dark-brown hover:text-deep-red' : 'text-cream-200 hover:text-white'
              }`}
            >
              <span>Contact</span>
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-deep-red scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left duration-300"></span>
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Lakhera Enterprises, I would like to inquire about automatic shutters and gates.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center shadow-sm border ${
                isScrolled
                  ? 'bg-white/80 hover:bg-white text-dark-brown border-dark-brown/15'
                  : 'bg-white/5 hover:bg-white/10 text-cream border-white/10'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
              Chat
            </a>
            
            <button
              onClick={onOpenQuote}
              className="group relative px-6 py-2.5 rounded-2xl text-xs uppercase tracking-wider font-extrabold text-cream-50 bg-gradient-to-r from-deep-red via-burgundy to-deep-red hover:from-burgundy hover:to-deep-red shadow-red-glow hover:shadow-red-glow/80 border border-gold/30 transition-all duration-300 flex items-center overflow-hidden active:scale-95"
            >
              <span className="relative z-10 flex items-center">
                Get Quote
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2.5 rounded-2xl border transition-colors focus:outline-none ${
              isScrolled
                ? 'bg-dark-brown/10 text-dark-brown border-dark-brown/20'
                : 'bg-white/5 text-cream border-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#EDE7C7]/98 text-dark-brown backdrop-blur-2xl border-b border-dark-brown/15 px-6 py-6 space-y-4 shadow-luxury animate-in slide-in-from-top duration-300">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="p-3 rounded-2xl text-sm font-semibold bg-dark-brown/5 text-dark-brown hover:bg-dark-brown/10"
              >
                Home
              </a>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, '#services')}
                className="p-3 rounded-2xl text-sm font-semibold bg-dark-brown/5 text-dark-brown hover:bg-dark-brown/10"
              >
                Services & Specs
              </a>
              <a
                href="#projects"
                onClick={(e) => handleNavClick(e, '#projects')}
                className="p-3 rounded-2xl text-sm font-semibold bg-dark-brown/5 text-dark-brown hover:bg-dark-brown/10"
              >
                Projects
              </a>
              <a
                href="#estimator"
                onClick={(e) => handleNavClick(e, '#estimator')}
                className="p-3 rounded-2xl text-sm font-bold bg-deep-red/15 border border-deep-red/30 text-deep-red"
              >
                Cost Estimator
              </a>
              <a
                href="#why-us"
                onClick={(e) => handleNavClick(e, '#why-us')}
                className="p-3 rounded-2xl text-sm font-semibold bg-dark-brown/5 text-dark-brown hover:bg-dark-brown/10"
              >
                Why Us
              </a>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, '#about')}
                className="p-3 rounded-2xl text-sm font-semibold bg-dark-brown/5 text-dark-brown hover:bg-dark-brown/10"
              >
                About
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="col-span-2 p-3 rounded-2xl text-sm font-semibold bg-dark-brown/5 text-dark-brown hover:bg-dark-brown/10 text-center"
              >
                Contact & Workshop
              </a>
            </div>

            <div className="pt-4 border-t border-dark-brown/15 flex flex-col space-y-3">
              <a 
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center p-3.5 rounded-2xl bg-white text-dark-brown font-bold text-sm border border-dark-brown/15 shadow-sm"
              >
                <Phone className="w-4 h-4 mr-2 text-deep-red" />
                Call {COMPANY_INFO.phoneDisplay}
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-wider text-cream-50 bg-gradient-to-r from-deep-red to-burgundy shadow-red-glow border border-gold/30 flex items-center justify-center"
              >
                Request Free Site Measurement & Quote
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
