import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, CheckCircle2, ArrowRight, Building, Compass, Sparkles, Star } from 'lucide-react';
import { COMPANY_INFO, CLIENT_PARTNERS } from '../data/content';

export default function AboutPreview({ onOpenQuote }) {
  return (
    <section id="about" className="py-28 sm:py-32 bg-[#EDE7C7] text-dark-brown relative overflow-hidden">
      
      {/* Decorative architectural grid lines */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #200E01 1px, transparent 1px), linear-gradient(to bottom, #200E01 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      ></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Luxury Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Company Story (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-7 text-left"
          >
            {/* Micro Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/80 border border-dark-brown/10 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-deep-red" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-dark-brown">
                Bhopal's Architectural Fabrication Atelier
              </span>
            </div>

            {/* Section Heading: 48–56px scale */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-dark-brown tracking-tight leading-[1.08]">
              Precision Metal Craftsmanship <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-deep-red">for Modern Architecture</span>
            </h2>

            {/* Story Description: 18px body scale */}
            <div className="space-y-4 text-base sm:text-lg text-dark-brown/80 font-normal leading-relaxed">
              <p>
                Established with a commitment to unyielding strength and refined aesthetics, <strong>Lakhera Enterprises</strong> operates from Bhopal, serving luxury villas, commercial towers, and large-scale industrial infrastructure across Madhya Pradesh.
              </p>
              <p>
                From motorized rolling shutters fitted with genuine high-torque <strong>Maxwell European-grade drives</strong> to 100% termite-proof <strong>Dewas GI Door Frames</strong> and bespoke <strong>CNC Fiber Laser Cut Gates</strong>, our team combines 18+ years of structural metalworking experience with computerized precision engineering.
              </p>
            </div>

            {/* Renowned Client Credentials Ribbon */}
            <div className="pt-2 border-t border-dark-brown/15">
              <div className="text-xs font-bold uppercase tracking-wider text-dark-brown/70 mb-3">
                Trusted By Renowned Infrastructure & Architecture Leaders:
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CLIENT_PARTNERS.map((client, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-2xl bg-white/80 border border-dark-brown/10 text-xs font-bold text-dark-brown shadow-sm flex items-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-deep-red" />
                    <span>{client.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-3">
              <button
                onClick={onOpenQuote}
                className="px-8 py-4 rounded-3xl font-serif text-sm uppercase tracking-wider font-extrabold text-cream-50 bg-gradient-to-r from-deep-red to-burgundy hover:from-burgundy hover:to-deep-red shadow-red-glow transition-all duration-300 flex items-center active:scale-98"
              >
                Schedule Free Site Inspection & Measurement
                <ArrowRight className="w-4 h-4 ml-2.5" />
              </button>
            </div>

          </motion.div>

          {/* Right Column: 4 Luxury Metric Cards (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              
              {/* Card 1: 1,400+ Projects */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white/90 border border-dark-brown/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-deep-red/10 text-deep-red flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-extrabold text-dark-brown pt-1">
                  1,400+
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-brown/70">
                  Projects Completed
                </div>
                <p className="text-[11px] text-dark-brown/60 leading-snug">
                  Commercial, industrial & luxury villa installations across MP.
                </p>
              </div>

              {/* Card 2: 5★ Rating */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white/90 border border-dark-brown/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-deep-red/10 text-deep-red flex items-center justify-center font-bold">
                  <Star className="w-6 h-6 fill-deep-red" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-extrabold text-dark-brown pt-1 flex items-center">
                  5.0 <span className="text-xl text-deep-red ml-1">★</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-brown/70">
                  Customer Rating
                </div>
                <p className="text-[11px] text-dark-brown/60 leading-snug">
                  Over 400+ verified 5-star builder & homeowner reviews.
                </p>
              </div>

              {/* Card 3: Dual Expertise */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white/90 border border-dark-brown/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-deep-red/10 text-deep-red flex items-center justify-center font-bold">
                  <Building className="w-6 h-6" />
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-extrabold text-dark-brown pt-1 leading-tight">
                  Residential & Commercial
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-brown/70">
                  Turnkey Solutions
                </div>
                <p className="text-[11px] text-dark-brown/60 leading-snug">
                  From villa entrance gates to 40-foot warehouse shutters.
                </p>
              </div>

              {/* Card 4: Bhopal Based */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white/90 border border-dark-brown/10 shadow-luxury hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 text-left space-y-2">
                <div className="w-11 h-11 rounded-2xl bg-deep-red/10 text-deep-red flex items-center justify-center font-bold">
                  <Compass className="w-6 h-6" />
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-extrabold text-dark-brown pt-1">
                  Bhopal Plant
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-dark-brown/70">
                  Habib Ganj Workshop
                </div>
                <p className="text-[11px] text-dark-brown/60 leading-snug">
                  Equipped with CNC fiber laser cutters & hydraulic press brakes.
                </p>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
