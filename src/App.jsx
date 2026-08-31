import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandMarquee from './components/BrandMarquee';
import AboutPreview from './components/AboutPreview';
import ServicesSection from './components/ServicesSection';
import IndustrialCapability from './components/IndustrialCapability';
import CostEstimator from './components/CostEstimator';
import ProjectsGallery from './components/ProjectsGallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import ServiceDetailModal from './components/ServiceDetailModal';
import { COMPANY_INFO } from './data/content';
import { MessageSquare, Phone, Calculator } from 'lucide-react';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedServiceDetail, setSelectedServiceDetail] = useState(null);
  const [preselectedService, setPreselectedService] = useState('Rolling Shutters');

  const handleOpenQuote = (serviceName) => {
    if (typeof serviceName === 'string') {
      setPreselectedService(serviceName);
    }
    setIsQuoteOpen(true);
  };

  const handleNavigateToEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 text-dark-brown font-sans selection:bg-deep-red selection:text-cream-50 relative">
      
      {/* 1. Sticky Navigation Bar with Marquee & Mega Menu */}
      <Navbar 
        onOpenQuote={() => handleOpenQuote('General Enquiry')}
      />

      {/* Main Page Flow */}
      <main>
        {/* 2. Autozon-Style Full-Screen Cinematic Hero */}
        <Hero 
          onOpenQuote={() => handleOpenQuote('General Enquiry')}
          onNavigateToEstimator={handleNavigateToEstimator}
        />

        {/* 3. Certified Steel & Automation Partner Ribbon */}
        <BrandMarquee />

        {/* 4. About Atelier & Bhopal Heritage */}
        <AboutPreview 
          onOpenQuote={() => handleOpenQuote('Site Visit Request')}
        />

        {/* 5. 6 Product Disciplines & Technical Cards */}
        <ServicesSection 
          onSelectService={(service) => setSelectedServiceDetail(service)}
          onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle || 'Rolling Shutters')}
        />

        {/* 6. Advanced Workshop Capabilities & Engineering Standards */}
        <IndustrialCapability 
          onOpenQuote={() => handleOpenQuote('Technical CAD Consultation')}
        />

        {/* 7. Interactive Rolling Shutter Cost Estimator */}
        <CostEstimator 
          onOpenQuote={() => handleOpenQuote('Rolling Shutter Custom Estimate')}
        />

        {/* 8. High-End Masonry Portfolio & Deluxe Lightbox */}
        <ProjectsGallery 
          onOpenQuote={(projectTitle) => handleOpenQuote(`Inquiry for ${projectTitle || 'Custom Project'}`)}
        />

        {/* 9. Why Choose Us (Engineering Standards) */}
        <WhyChooseUs 
          onOpenQuote={() => handleOpenQuote('Quality Consultation')}
        />

        {/* 10. Architect & Client Testimonials */}
        <Testimonials />

        {/* 11. Contact & Bhopal Workshop Section */}
        <ContactSection />
      </main>

      {/* 12. Luxury Multi-Column Footer */}
      <Footer 
        onOpenQuote={() => handleOpenQuote('General Enquiry')}
      />

      {/* Floating Action Buttons for Quick Access */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
        {/* Estimator Quick Pill */}
        <button
          onClick={handleNavigateToEstimator}
          className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-full bg-dark-brown text-cream border border-gold/40 shadow-lg hover:shadow-gold-glow hover:bg-dark-brown-light transition-all text-xs font-semibold"
          title="Open Shutter Cost Estimator"
        >
          <Calculator className="w-3.5 h-3.5 text-gold-light" />
          <span>Quick Cost Estimator</span>
        </button>

        {/* Floating WhatsApp Button */}
        <a
          href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(COMPANY_INFO.whatsappDefaultMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl hover:shadow-emerald-600/50 transition-all flex items-center justify-center transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </a>
      </div>

      {/* Quick Quote Modal */}
      <QuoteModal 
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        initialService={preselectedService}
      />

      {/* Service Detailed Specifications Modal */}
      <ServiceDetailModal 
        service={selectedServiceDetail}
        onClose={() => setSelectedServiceDetail(null)}
        onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle)}
      />

    </div>
  );
}
