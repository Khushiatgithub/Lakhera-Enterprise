import React, { useState } from 'react';
import { ShieldCheck, Cpu, Sparkles, Layers, CheckCircle2, ArrowRight, Settings, Sliders, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CAPABILITIES = [
  {
    id: "laser",
    tab: "01. CNC Laser Cutting",
    title: "High-Power German Fiber Laser Processing",
    subtitle: "Tolerances within ±0.05 mm across Mild Steel, Corten & SS 304 up to 12mm thickness",
    desc: "Our Govindpura workshop houses high-precision CNC fiber lasers capable of cutting intricate geometric patterns, architectural lattice jalis, and heavy industrial plates with zero edge burrs and flawless repeatability.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Laser Accuracy", val: "±0.05 mm" },
      { label: "Max Cutting Thickness", val: "Up to 12 mm" },
      { label: "Material Support", val: "MS, GI, SS 304, Corten" },
      { label: "Input Formats", val: "AutoCAD DWG, DXF, PDF" }
    ],
    features: [
      "Computerized nesting software minimizing raw steel scrap",
      "Clean bevel-free cutting ready for direct TIG/MIG welding",
      "Custom decorative motifs, calligraphy & geometric screens",
      "Rapid prototype delivery within 24 hours in Bhopal"
    ]
  },
  {
    id: "shutters",
    tab: "02. Shutter Slat Profiling",
    title: "Automated Roll Forming & Heavy Guide Channels",
    subtitle: "Precision roll-formed Tata/Jindal prime galvanized slats from 18 to 22 gauge",
    desc: "Each rolling shutter curtain is roll-formed with uniform interlocking curls that distribute load evenly across heavy-duty side guide channels equipped with noise-dampening PVC brush strips and anti-drop safety brackets.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Available Gauges", val: "18G, 20G, 22G Prime GI" },
      { label: "Max Span Width", val: "Up to 40 ft Single Bay" },
      { label: "Zinc Coating", val: "Min 120 GSM Hot-Dip" },
      { label: "Wind Load Rating", val: "Class 3 Certified" }
    ],
    features: [
      "Perforated vision slats for ventilation and commercial display",
      "High-tensile oil-tempered helical counterbalance springs",
      "Heavy-gauge bottom rail with integrated dual-lock brackets",
      "Protective GI hood box with anti-dust weather seals"
    ]
  },
  {
    id: "maxwell",
    tab: "03. Maxwell Automation",
    title: "European-Grade High-Torque Motor Rigging",
    subtitle: "300kg to 2,000kg side & tubular drives with emergency manual chain overrides",
    desc: "As certified Maxwell installation partners, we wire each motor with thermal overload cutoff sensors, dual micro-limit switches, 50-meter wireless RF remotes, and manual clutch releases that ensure seamless operation during power blackouts.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Lifting Capacities", val: "300 kg – 2,000 kg" },
      { label: "Motor Warranty", val: "2-Year Full Replacement" },
      { label: "Control Options", val: "RF Remotes, Keypad, Wi-Fi" },
      { label: "Operating Noise", val: "< 55 dB Whisper Quiet" }
    ],
    features: [
      "100% pure copper winding for continuous industrial duty cycle",
      "Mechanical manual release chain for emergency power outages",
      "Optional infrared anti-crush safety sensors & flashing warning lights",
      "Smartphone IoT integration with real-time open/close alerts"
    ]
  },
  {
    id: "surface",
    tab: "04. Multi-Stage Coating",
    title: "Zinc Phosphating & Polyurethane PU Finishes",
    subtitle: "Corrosion resistance exceeding 1,000 hours salt spray test for central Indian climates",
    desc: "Before finishing, every fabricated gate and shutter component undergoes multi-stage chemical degreasing and zinc phosphating pre-treatment, followed by electrostatic powder coating or marine-grade polyurethane metallic coatings.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    stats: [
      { label: "Salt Spray Test", val: "> 1,000 Hours Certified" },
      { label: "Film Thickness", val: "80 – 120 Microns" },
      { label: "Finish Palette", val: "Antique Bronze, Charcoal, Red" },
      { label: "UV Resistance", val: "Non-Fading Exterior Grade" }
    ],
    features: [
      "Chemical degreasing and rust-inhibiting zinc phosphate bath",
      "AkzoNobel architectural-grade pure polyester powder coat",
      "Matte, satin, metallic bronze, and gloss textured options",
      "10-year surface warranty against chalking and peeling"
    ]
  }
];

export default function IndustrialCapability({ onOpenQuote }) {
  const [activeTabId, setActiveTabId] = useState(CAPABILITIES[0].id);
  const activeCap = CAPABILITIES.find(c => c.id === activeTabId) || CAPABILITIES[0];

  return (
    <section className="py-28 bg-dark-brown text-cream relative overflow-hidden border-b border-dark-brown-border">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-deep-red/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-burgundy/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-dark-brown-surface border border-gold/30 shadow-sm mb-4">
            <Settings className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
              Precision Manufacturing Standards
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cream tracking-tight">
            Advanced Workshop Capabilities
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-cream-300 font-light">
            Step inside our Govindpura engineering plant to see how German CNC fiber lasers, hydraulic press brakes, and Maxwell automation drives come together.
          </p>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {CAPABILITIES.map((cap) => {
            const isActive = activeTabId === cap.id;
            return (
              <button
                key={cap.id}
                onClick={() => setActiveTabId(cap.id)}
                className={`px-4 sm:px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                  isActive
                    ? 'bg-gradient-to-r from-deep-red via-burgundy to-deep-red text-cream-50 border-gold/40 shadow-red-glow scale-105'
                    : 'bg-dark-brown-surface/80 text-cream-300 border-dark-brown-border hover:border-gold/30 hover:text-white'
                }`}
              >
                {cap.tab}
              </button>
            );
          })}
        </div>

        {/* Active Capability Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCap.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="p-6 sm:p-10 rounded-3xl bg-dark-brown-surface/90 border border-dark-brown-border shadow-2xl backdrop-blur-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Technical Description & Feature Points (7 Cols) */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                    {activeCap.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-2 leading-tight">
                    {activeCap.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-cream-300 leading-relaxed font-light">
                  {activeCap.desc}
                </p>

                {/* 4 Technical Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {activeCap.stats.map((s, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-dark-brown-card border border-dark-brown-border">
                      <div className="text-[10px] text-cream-400 font-semibold">{s.label}</div>
                      <div className="text-xs font-bold text-gold-light mt-1">{s.val}</div>
                    </div>
                  ))}
                </div>

                {/* Bullet Features */}
                <div className="space-y-2.5 pt-2 border-t border-dark-brown-border">
                  {activeCap.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start text-xs text-cream-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="pt-3">
                  <button
                    onClick={onOpenQuote}
                    className="px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest text-cream-50 bg-deep-red hover:bg-deep-red-hover shadow-red-glow border border-gold/30 transition-all flex items-center"
                  >
                    Request Technical CAD Consultation
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </button>
                </div>
              </div>

              {/* Right Column: High-Res Machinery / Fabrication Photo (5 Cols) */}
              <div className="lg:col-span-5">
                <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden border border-gold/30 shadow-luxury-dark bg-dark-brown-card p-1">
                  <img
                    src={activeCap.image}
                    alt={activeCap.title}
                    className="w-full h-full object-cover rounded-[22px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/90 via-transparent to-transparent rounded-[22px]"></div>

                  <div className="absolute bottom-5 left-5 right-5 text-cream">
                    <span className="px-3 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider bg-deep-red text-cream-100 shadow-sm">
                      Govindpura Plant
                    </span>
                    <p className="text-xs font-bold text-white mt-1.5">
                      IS 4351 & IS 2062 Certified Quality Compliance
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
