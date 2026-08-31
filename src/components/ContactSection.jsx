import React, { useState } from 'react';
import { COMPANY_INFO, SERVICES, FAQS } from '../data/content';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, ChevronDown, ChevronUp, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Rolling Shutters',
    dimensions: '',
    location: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    // Direct WhatsApp Message trigger with the customer's enquiry details
    const text = `*NEW ENQUIRY - LAKHERA ENTERPRISES (BHOPAL)*\n` +
      `----------------------------------------\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `📧 *Email:* ${formData.email || 'Not provided'}\n` +
      `🛠️ *Service Required:* ${formData.service}\n` +
      `📐 *Dimensions / Quantity:* ${formData.dimensions || 'To be measured on site'}\n` +
      `📍 *Location in Bhopal/MP:* ${formData.location || 'Bhopal'}\n` +
      `💬 *Message:* ${formData.message || 'Please arrange a free site visit / quotation.'}\n` +
      `----------------------------------------`;

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-dark-brown text-cream relative overflow-hidden">
      {/* Ambient background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-deep-red/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-burgundy/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-dark-brown-surface border border-gold/30 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
              Atelier & Workshop Connect
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cream tracking-tight">
            Consult With Our Engineering Team
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-cream-300 font-light">
            Visit our Govindpura fabrication plant, schedule a complimentary on-site laser survey in Bhopal, or share your architectural drawings for an itemized estimate.
          </p>
        </div>

        {/* 2-Column Grid: Form & Workshop Contact Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Premium Enquiry Form (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-9 rounded-3xl bg-dark-brown-surface/90 border border-dark-brown-border shadow-2xl backdrop-blur-md">
            
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-dark-brown-border">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Request Official Quotation & Laser Survey
                </h3>
                <p className="text-xs text-cream-300 mt-1">
                  Fast response within 2 hours • Complimentary on-site laser measurements anywhere in Bhopal.
                </p>
              </div>
              <div className="hidden sm:block p-3 rounded-2xl bg-deep-red/20 border border-deep-red/40 text-deep-red-light">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-dark-brown-card border border-emerald-500/40 text-center space-y-4 animate-in fade-in duration-300">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-serif text-2xl font-bold text-white">
                  Enquiry Dispatched Successfully!
                </h4>
                <p className="text-sm text-cream-300 max-w-md mx-auto">
                  Our senior fabrication engineer has received your specifications and will connect with you immediately to schedule site measurements.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-cream bg-dark-brown-surface border border-cream/20 hover:bg-dark-brown-light"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ar. Vikram Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-dark-brown-card border border-dark-brown-border text-cream placeholder-cream-400/50 text-xs focus:outline-none focus:border-gold-light transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1.5">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98260 XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-dark-brown-card border border-dark-brown-border text-cream placeholder-cream-400/50 text-xs focus:outline-none focus:border-gold-light transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1.5">
                      Service Required
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-dark-brown-card border border-dark-brown-border text-cream text-xs focus:outline-none focus:border-gold-light transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title} className="bg-dark-brown text-cream">
                          {s.title}
                        </option>
                      ))}
                      <option value="Complete Villa Architectural Metal Package" className="bg-dark-brown text-cream">
                        Complete Villa Architectural Metal Package
                      </option>
                      <option value="Industrial Shed & Mezzanine" className="bg-dark-brown text-cream">
                        Industrial Shed & Mezzanine
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1.5">
                      Site Location / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Arera Colony / Mandideep / Bhopal"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-dark-brown-card border border-dark-brown-border text-cream placeholder-cream-400/50 text-xs focus:outline-none focus:border-gold-light transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1.5">
                    Approximate Dimensions / Openings (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2 Rolling Shutters (12x10 ft) + 1 Laser Gate (16x7 ft)"
                    value={formData.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-brown-card border border-dark-brown-border text-cream placeholder-cream-400/50 text-xs focus:outline-none focus:border-gold-light transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1.5">
                    Project Details & Notes
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Tell us about your project, automation preferences (Maxwell motor, smart remote), or CAD drawing details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-dark-brown-card border border-dark-brown-border text-cream placeholder-cream-400/50 text-xs focus:outline-none focus:border-gold-light transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-xs sm:text-sm text-cream-50 bg-gradient-to-r from-deep-red via-burgundy-light to-deep-red hover:from-deep-red-hover hover:to-burgundy shadow-red-glow border border-gold/30 transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit & Open WhatsApp Quotation</span>
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Right Column: Contact Info & Bhopal Workshop Details (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-dark-brown-surface/90 border border-dark-brown-border shadow-xl space-y-5">
              <h4 className="font-serif text-xl font-bold text-white border-b border-dark-brown-border pb-3">
                Fabrication Atelier & Works
              </h4>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-2xl bg-deep-red/20 text-deep-red-light border border-deep-red/40 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-cream-400 font-bold uppercase tracking-wider">Direct Hotline</div>
                  <a 
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-base font-bold text-cream hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <div className="text-xs text-cream-400 mt-0.5">
                    Landline: {COMPANY_INFO.phoneSecondary}
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-cream-400 font-bold uppercase tracking-wider">WhatsApp Business</div>
                  <a 
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappDefaultMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    Chat with Engineering Desk
                  </a>
                  <div className="text-xs text-cream-400 mt-0.5">
                    Send drawings, site photos & DWG files
                  </div>
                </div>
              </div>

              {/* Workshop Address */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-2xl bg-burgundy/30 text-gold-light border border-gold/30 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-cream-400 font-bold uppercase tracking-wider">Central Works Address</div>
                  <p className="text-xs font-semibold text-cream leading-snug mt-0.5">
                    {COMPANY_INFO.address}
                  </p>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs text-gold-light hover:underline mt-1 font-medium"
                  >
                    Open Google Maps Navigation →
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-2xl bg-dark-brown-card text-cream-300 border border-dark-brown-border shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-cream-400 font-bold uppercase tracking-wider">Operating Hours</div>
                  <p className="text-xs text-cream font-medium">Monday – Saturday: 9:00 AM – 8:30 PM</p>
                  <p className="text-xs text-cream-400">Sunday: Site laser surveys by prior booking</p>
                </div>
              </div>
            </div>

            {/* Embedded Bhopal Map Visual Card */}
            <div className="rounded-3xl overflow-hidden bg-dark-brown-surface border border-dark-brown-border shadow-xl p-1">
              <div className="relative h-48 w-full bg-dark-brown-card rounded-[22px] overflow-hidden flex items-center justify-center">
                {/* Simulated Grid Pattern */}
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#EDE7C7_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="relative z-10 text-center p-4">
                  <div className="w-10 h-10 rounded-full bg-deep-red text-white flex items-center justify-center mx-auto mb-2 shadow-red-glow animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h5 className="font-serif text-lg font-bold text-white">Lakhera Enterprises Works</h5>
                  <p className="text-xs text-cream-300">Shop No. 15, Near Raja Bhoj Arcade, Habib Ganj, Bhopal</p>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 px-4 py-1.5 rounded-full text-xs font-bold bg-cream text-dark-brown hover:bg-white shadow-md transition-all"
                  >
                    Get Driving Directions
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
              Frequently Asked Architectural & Technical Questions
            </h3>
            <p className="text-xs text-cream-400 mt-1">
              Clear answers regarding rolling shutter automation, laser cut fabrication, and warranties.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-dark-brown-surface/90 border border-dark-brown-border overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between font-serif text-base sm:text-lg font-bold text-cream hover:text-white"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-deep-red-light shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-cream-400 shrink-0 ml-2" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-cream-300 leading-relaxed border-t border-dark-brown-border/60 pt-3 font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
