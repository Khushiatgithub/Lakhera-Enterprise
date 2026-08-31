import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, Phone, ChevronDown, Sparkles, Award, Compass, Calculator } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

const HERO_SLIDES = [
  {
    id: 1,
    category: "Security & Industrial Automation",
    title: "Motorized Rolling Shutters & Maxwell Drives",
    subtitle: "Engineered with 18–22 gauge Tata galvanized steel, whisper-quiet Maxwell high-torque automation, and emergency manual overrides for commercial complexes and industrial warehouses across Central India.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=85",
    tag: "High-Tensile Security",
    highlight: "IS 4351 Certified"
  },
  {
    id: 2,
    category: "Luxury Architectural Entrances",
    title: "Bespoke CNC Laser Cut Gates & Railings",
    subtitle: "Precision German fiber laser cutting up to 12mm plate thickness. Mastercrafted with seamless argon TIG welding, heavy-duty pivot bearings, and marine-grade polyurethane antique bronze finishes.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
    tag: "±0.05 mm Laser Accuracy",
    highlight: "Villa & Estate Specialist"
  },
  {
    id: 3,
    category: "Heavy Structural Fabrication",
    title: "Industrial PEB Sheds & GI Door Frames",
    subtitle: "Complete structural steel fabrication, 100% termite-proof Dewas GI chaukhats, and PEB portal trusses trusted by Dilip Buildcon, Asnani Builders, and leading Bhopal developers.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85",
    tag: "18+ Years Legacy",
    highlight: "Habib Ganj Plant"
  }
];

export default function Hero({ onOpenQuote, onNavigateToEstimator }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handleScrollDown = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-dark-brown pt-28 sm:pt-36 pb-12">
      
      {/* Cinematic Full-Screen Carousel Background with Dark Brown Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center filter brightness-[0.62] contrast-[1.15]"
          />
          {/* Autozon-inspired rich Dark Brown and Burgundy atmospheric gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark-brown/95 via-dark-brown/75 to-dark-brown/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-brown via-transparent to-dark-brown/60"></div>
          <div className="absolute inset-0 bg-burgundy/15 mix-blend-multiply"></div>
          
          {/* Fine architectural grid overlay */}
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, #EDE7C7 1px, transparent 1px), linear-gradient(to bottom, #EDE7C7 1px, transparent 1px)',
              backgroundSize: '48px 48px'
            }}
          ></div>
        </motion.div>
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column: Massive Headline & Editorial Content (8 Cols) */}
          <div className="lg:col-span-8 text-left space-y-7">
            
            {/* Category Micro-Badge */}
            <motion.div
              key={`badge-${slide.id}`}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-dark-brown-surface/80 border border-gold/30 backdrop-blur-md shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-light" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
                {slide.category}
              </span>
              <span className="text-white/30">•</span>
              <span className="text-[11px] font-semibold text-gold-light uppercase tracking-wider">
                {slide.highlight}
              </span>
            </motion.div>

            {/* Massive Serif Heading: 72–88px typography scale */}
            <motion.h1
              key={`heading-${slide.id}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-extrabold tracking-tight text-white leading-[1.04]"
            >
              {slide.title.split('&').map((part, i) => (
                <span key={i} className="block">
                  {i > 0 && <span className="font-serif italic font-normal text-gold-light mr-2">&</span>}
                  <span className={i === 1 ? 'shimmer-text' : 'text-cream'}>
                    {part.trim()}
                  </span>
                </span>
              ))}
            </motion.h1>

            {/* Elegant Subheading: 18px body scale */}
            <motion.p
              key={`sub-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-[19px] text-cream-200/90 max-w-2xl font-light leading-relaxed tracking-wide"
            >
              {slide.subtitle}
            </motion.p>

            {/* Two Premium CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3.5 sm:space-y-0 sm:space-x-4"
            >
              {/* Primary Deep Red CTA */}
              <button
                onClick={onOpenQuote}
                className="group relative px-8 py-4 rounded-3xl font-serif text-sm uppercase tracking-widest font-extrabold text-cream-50 bg-gradient-to-r from-deep-red via-burgundy to-deep-red hover:from-burgundy hover:to-deep-red shadow-red-glow hover:shadow-red-glow/80 border border-gold/40 transition-all duration-300 flex items-center justify-center overflow-hidden active:scale-98"
              >
                <span className="relative z-10 flex items-center">
                  Request Consultation & Quote
                  <ArrowRight className="w-4 h-4 ml-2.5 group-hover:translate-x-1.5 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>

              {/* Secondary Luxury Glass/Cream Outline CTA */}
              <button
                onClick={onNavigateToEstimator}
                className="px-7 py-4 rounded-3xl font-serif text-sm uppercase tracking-widest font-bold text-cream bg-white/5 hover:bg-white/10 border border-gold/30 hover:border-gold/60 backdrop-blur-md transition-all flex items-center justify-center space-x-2"
              >
                <Calculator className="w-4 h-4 text-gold-light" />
                <span>Calculate Shutter Cost</span>
              </button>
            </motion.div>

          </div>

          {/* Right Hero Column: Luxury Glass Floating Specs Showcase (4 Cols) */}
          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="p-7 rounded-3xl bg-dark-brown-surface/85 backdrop-blur-xl border border-gold/30 shadow-luxury-dark text-left space-y-5"
            >
              {/* Slide Counter Indicator */}
              <div className="flex justify-between items-center pb-4 border-b border-dark-brown-border">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-gold-light" />
                  <span className="text-xs font-serif font-bold tracking-wider text-cream">
                    ENGINEERING ATELIER
                  </span>
                </div>
                <div className="text-xs font-mono font-bold text-gold-light">
                  0{currentSlide + 1} / 0{HERO_SLIDES.length}
                </div>
              </div>

              {/* Slide Thumbnail Tabs */}
              <div className="space-y-2.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-full text-left p-3 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                      currentSlide === idx
                        ? 'bg-deep-red/30 border-gold/40 text-white'
                        : 'bg-dark-brown-card/40 border-dark-brown-border/60 text-cream-400 hover:text-cream hover:bg-dark-brown-card'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] uppercase font-bold tracking-wider opacity-80">
                        0{idx + 1}. {s.category}
                      </div>
                      <div className="text-xs font-serif font-bold text-cream line-clamp-1 mt-0.5">
                        {s.title}
                      </div>
                    </div>
                    {currentSlide === idx && (
                      <span className="w-2 h-2 rounded-full bg-deep-red-light shrink-0 ml-2 animate-ping"></span>
                    )}
                  </button>
                ))}
              </div>

              {/* Fast Direct Phone Line */}
              <div className="pt-2">
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="w-full py-3.5 px-4 rounded-2xl bg-dark-brown-card hover:bg-dark-brown-light border border-dark-brown-border text-cream-200 hover:text-white transition-all flex items-center justify-center text-xs font-bold tracking-wider"
                >
                  <Phone className="w-3.5 h-3.5 mr-2 text-deep-red-light" />
                  Direct Desk: {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Bottom Scroll Indicator & Trust Metric Divider Strip */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 w-full mt-10">
        
        {/* Animated Scroll Down Indicator */}
        <div className="flex flex-col items-center justify-center mb-6">
          <button
            onClick={handleScrollDown}
            className="group flex flex-col items-center space-y-1.5 text-cream-400 hover:text-cream transition-colors focus:outline-none"
            aria-label="Scroll to content"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light/90">
              Explore Atelier
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-8 rounded-full border border-gold/40 flex items-start justify-center p-1"
            >
              <div className="w-1.5 h-2 rounded-full bg-deep-red-light"></div>
            </motion.div>
          </button>
        </div>

        {/* 4-Column Architectural Trust Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-5 rounded-3xl bg-dark-brown-surface/80 backdrop-blur-md border border-dark-brown-border shadow-luxury-dark">
          <div className="p-3 border-r border-dark-brown-border last:border-0 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-cream">1,400+</div>
            <div className="text-[11px] text-cream-400 font-medium uppercase tracking-wider mt-0.5">
              Projects Completed
            </div>
          </div>

          <div className="p-3 border-r border-dark-brown-border last:border-0 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-gold-light">Maxwell</div>
            <div className="text-[11px] text-cream-400 font-medium uppercase tracking-wider mt-0.5">
              Certified Automation
            </div>
          </div>

          <div className="p-3 border-r border-dark-brown-border last:border-0 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-cream">±0.05 mm</div>
            <div className="text-[11px] text-cream-400 font-medium uppercase tracking-wider mt-0.5">
              CNC Fiber Laser
            </div>
          </div>

          <div className="p-3 text-left">
            <div className="font-serif text-xl sm:text-2xl font-bold text-deep-red-light">5-Year</div>
            <div className="text-[11px] text-cream-400 font-medium uppercase tracking-wider mt-0.5">
              Structural Warranty
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
