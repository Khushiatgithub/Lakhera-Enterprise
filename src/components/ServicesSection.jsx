import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/content';
import { ShieldCheck, Cpu, DoorOpen, Sparkles, Grid, Hammer, ArrowRight, Eye } from 'lucide-react';

const iconMap = {
  ShieldCheck: ShieldCheck,
  Cpu: Cpu,
  DoorOpen: DoorOpen,
  Sparkles: Sparkles,
  Grid: Grid,
  Hammer: Hammer,
};

export default function ServicesSection({ onSelectService, onOpenQuote }) {
  return (
    <section id="services" className="py-32 bg-cream-50 text-dark-brown relative overflow-hidden border-t border-dark-brown/10">
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-dark-brown/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-deep-red" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-dark-brown">
              Engineering Disciplines & Product Catalog
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-dark-brown tracking-tight leading-[1.06]">
            Architectural Fabrication <br className="hidden sm:inline" />
            <span className="font-serif italic font-normal text-deep-red">& Automation Systems</span>
          </h2>
          
          <p className="mt-5 text-base sm:text-lg text-dark-brown/75 font-normal max-w-2xl mx-auto leading-relaxed">
            Precision roll-formed security shutters, high-torque European motor automation, and bespoke laser-crafted gates forged in Bhopal.
          </p>
        </div>

        {/* 6 Premium Service Feature Cards Grid (12-Column Responsive Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || ShieldCheck;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="group relative rounded-3xl bg-white border border-dark-brown/10 overflow-hidden shadow-luxury hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 flex flex-col justify-between text-left"
              >
                <div>
                  {/* High-Impact Edge-to-Edge Image Presentation with Zoom Effect */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-dark-brown">
                    <img
                      src={service.image}
                      alt={service.title}
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80";
                      }}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/85 via-dark-brown/30 to-transparent"></div>

                    {/* Minimal Icon Badge */}
                    <div className="absolute top-4 left-4 p-3 rounded-2xl bg-dark-brown/90 text-gold-light backdrop-blur-md border border-white/10 shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Category Subtitle Pill */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light bg-dark-brown/90 px-3.5 py-1.5 rounded-xl backdrop-blur-md border border-white/10 shadow-sm">
                        {service.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Burgundy Accent Line */}
                  <div className="h-1 w-full bg-gradient-to-r from-deep-red via-burgundy to-transparent"></div>

                  {/* Card Content & Typography */}
                  <div className="p-8 space-y-4">
                    {/* Card Title: 24–28px Playfair Scale */}
                    <h3 className="font-serif text-2xl sm:text-[26px] font-extrabold text-dark-brown tracking-tight group-hover:text-deep-red transition-colors">
                      {service.title}
                    </h3>

                    {/* Body: 18px / 16px Inter scale */}
                    <p className="text-sm sm:text-base text-dark-brown/75 leading-relaxed line-clamp-3 font-normal">
                      {service.shortDesc}
                    </p>

                    {/* Key Technical Highlights */}
                    <div className="space-y-2 pt-3 border-t border-dark-brown/10">
                      {service.features.slice(0, 2).map((feat, idx) => (
                        <div key={idx} className="flex items-start text-xs text-dark-brown/80 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-deep-red mr-2 mt-1.5 shrink-0"></span>
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="px-8 pb-8 pt-3 flex items-center justify-between border-t border-dark-brown/5">
                  <button
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-deep-red hover:text-burgundy transition-colors group/btn"
                  >
                    <Eye className="w-4 h-4 mr-1.5" />
                    <span>View Specifications</span>
                  </button>

                  <button
                    onClick={() => onOpenQuote(service.title)}
                    className="p-3 rounded-2xl bg-dark-brown text-cream hover:bg-deep-red hover:text-white transition-all duration-300 shadow-sm active:scale-95"
                    title={`Request Quote for ${service.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Custom Architectural CAD Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-dark-brown via-burgundy to-dark-brown text-cream shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-left border border-gold/20"
        >
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light">
              Bespoke Architectural Engineering
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              Need custom CAD drafting or non-standard openings?
            </h3>
            <p className="text-xs sm:text-sm text-cream-300 font-light leading-relaxed">
              Send us your architectural drawings (AutoCAD DWG, DXF, or PDF) for precision laser nesting, structural load calculations, and turnkey factory estimates.
            </p>
          </div>

          <button
            onClick={() => onOpenQuote("Custom Architectural Drawing")}
            className="px-8 py-4 rounded-3xl font-serif text-xs uppercase tracking-widest font-extrabold text-cream-50 bg-deep-red hover:bg-deep-red-hover shadow-red-glow border border-gold/30 transition-all shrink-0 active:scale-98"
          >
            Upload CAD Drawings →
          </button>
        </motion.div>

      </div>
    </section>
  );
}
