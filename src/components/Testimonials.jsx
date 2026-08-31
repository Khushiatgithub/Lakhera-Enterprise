import React from 'react';
import { TESTIMONIALS } from '../data/content';
import { Star, Quote, CheckCircle2, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  return (
    <section className="py-28 sm:py-32 bg-[#EDE7C7] text-dark-brown relative overflow-hidden border-t border-dark-brown/10">
      
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-deep-red/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/80 border border-dark-brown/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-deep-red" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-dark-brown">
              Architectural & Builder Endorsements
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-dark-brown tracking-tight leading-[1.08]">
            Trusted by Leaders in <br className="hidden sm:inline" />
            <span className="font-serif italic font-normal text-deep-red">Construction & Architecture</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-dark-brown/75 font-normal">
            Read verified feedback from prominent infrastructure developers, principal architects, and luxury homeowners in Bhopal.
          </p>
        </div>

        {/* Luxury Glass Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-8 sm:p-9 rounded-3xl bg-white/90 backdrop-blur-md border border-dark-brown/10 shadow-luxury hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between relative group text-left"
            >
              {/* Elegant Quotation Mark */}
              <div className="absolute top-6 right-7 text-dark-brown/10 group-hover:text-deep-red/20 transition-colors">
                <Quote className="w-12 h-12 transform rotate-180" />
              </div>

              <div className="space-y-4">
                {/* 5-Star Rating */}
                <div className="flex items-center space-x-1 text-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                  <span className="text-xs font-bold text-dark-brown/80 ml-2">5.0 Verified Review</span>
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-dark-brown/85 font-normal leading-relaxed italic relative z-10">
                  "{review.quote}"
                </p>
              </div>

              {/* Author Avatar & Project Credentials */}
              <div className="mt-8 pt-6 border-t border-dark-brown/10">
                <div className="flex items-center space-x-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-dark-brown text-cream flex items-center justify-center font-serif font-bold text-base shadow-sm shrink-0">
                    {review.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-extrabold text-dark-brown leading-snug">
                      {review.name}
                    </h4>
                    <p className="text-xs text-dark-brown/70 font-medium">
                      {review.role}
                    </p>
                  </div>
                </div>

                <div className="mt-3 px-3 py-1 rounded-xl bg-dark-brown/5 text-[11px] font-semibold text-deep-red flex items-center justify-between">
                  <span>Scope: {review.project}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bhopal Verified Rating Strip */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center space-x-3 px-7 py-3.5 rounded-full bg-white/90 border border-dark-brown/10 shadow-sm">
            <span className="flex items-center text-gold font-extrabold text-sm tracking-wider">
              ★ ★ ★ ★ ★
            </span>
            <span className="text-xs sm:text-sm font-bold text-dark-brown">
              5.0 Average Rating Across 400+ Bhopal & Central India Projects
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
