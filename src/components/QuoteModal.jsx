import React, { useState } from 'react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { X, Send, MessageSquare, Phone, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose, initialService }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || 'Rolling Shutters');
  const [dimensions, setDimensions] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please provide your name and contact phone number.");
      return;
    }

    const text = `*NEW QUOTATION REQUEST - LAKHERA ENTERPRISES (BHOPAL)*\n` +
      `----------------------------------------\n` +
      `👤 *Name:* ${name}\n` +
      `📞 *Phone:* ${phone}\n` +
      `🛠️ *Service:* ${service}\n` +
      `📐 *Dimensions / Quantity:* ${dimensions || 'Needs on-site laser measurement'}\n` +
      `📝 *Notes:* ${notes || 'Please provide quotation and site visit timeline.'}\n` +
      `----------------------------------------`;

    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl bg-dark-brown text-cream border border-gold/30 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-dark-brown-surface/80 text-cream hover:text-white border border-cream/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Strip */}
        <div className="p-6 sm:p-7 bg-gradient-to-r from-deep-red via-burgundy-dark to-dark-brown border-b border-cream/10">
          <div className="flex items-center space-x-2 text-gold-light text-xs font-bold uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Bhopal Atelier Consultation</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">
            Request Quotation & Site Laser Survey
          </h3>
          <p className="text-xs text-cream-200 mt-1 font-light">
            Receive an itemized estimate for Maxwell motorized shutters, CNC gates, and GI frames within 2 hours.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <h4 className="font-serif text-2xl font-bold text-white">
                Quotation Request Forwarded!
              </h4>
              <p className="text-sm text-cream-300">
                Your specifications have been forwarded to our senior fabrication engineer in Bhopal. We will contact you immediately.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-4 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-cream-50 bg-deep-red hover:bg-deep-red-hover"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-brown-surface border border-dark-brown-border text-cream text-xs focus:outline-none focus:border-gold-light"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98260 XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-brown-surface border border-dark-brown-border text-cream text-xs focus:outline-none focus:border-gold-light"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1">
                  Service Discipline
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-brown-surface border border-dark-brown-border text-cream text-xs focus:outline-none focus:border-gold-light"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title} className="bg-dark-brown text-cream">
                      {s.title}
                    </option>
                  ))}
                  <option value="Complete Architectural Villa Metal Package" className="bg-dark-brown text-cream">
                    Complete Architectural Villa Metal Package
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1">
                  Dimensions / Quantity (Approx)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10 ft width × 9 ft height, 2 units"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-brown-surface border border-dark-brown-border text-cream text-xs focus:outline-none focus:border-gold-light"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-cream-300 mb-1">
                  Specific Requirements / Site Address
                </label>
                <textarea
                  rows="2"
                  placeholder="Any preferences for Maxwell motor model, laser sheet thickness, or site location in Bhopal..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-brown-surface border border-dark-brown-border text-cream text-xs focus:outline-none focus:border-gold-light resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:flex-1 py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs text-cream-50 bg-gradient-to-r from-deep-red via-burgundy-light to-deep-red hover:from-deep-red-hover hover:to-burgundy shadow-red-glow border border-gold/30 transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </button>

                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-cream bg-dark-brown-surface hover:bg-dark-brown-light border border-dark-brown-border transition-all flex items-center justify-center"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-deep-red-light" />
                  Call Atelier
                </a>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
