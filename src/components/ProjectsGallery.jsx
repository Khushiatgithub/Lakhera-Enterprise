import React, { useState, useEffect } from 'react';
import { PROJECTS, COMPANY_INFO } from '../data/content';
import { MapPin, Eye, X, ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Sparkles, MessageSquare, Maximize2, Calendar, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsGallery({ onOpenQuote }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);

  const categories = [
    { key: 'all', label: 'All Portfolios' },
    { key: 'laser-gates', label: 'CNC Laser Gates' },
    { key: 'shutters', label: 'Motorized Shutters' },
    { key: 'gi-frames', label: 'GI Door Frames' },
    { key: 'pipe-gates', label: 'Pipe Gates & Grills' },
    { key: 'fabrication', label: 'PEB Steel Structures' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.categoryKey === activeCategory);

  const selectedProject = selectedProjectIndex !== null ? filteredProjects[selectedProjectIndex] : null;

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProjectIndex === null) return;
      if (e.key === 'Escape') setSelectedProjectIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedProjectIndex((prev) => (prev + 1) % filteredProjects.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedProjectIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectIndex, filteredProjects]);

  const handleNextProject = () => {
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((prev) => (prev + 1) % filteredProjects.length);
    }
  };

  const handlePrevProject = () => {
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
    }
  };

  // WhatsApp Enquiry for specific project
  const handleProjectWhatsApp = (project) => {
    const text = `*PROJECT INQUIRY - LAKHERA ENTERPRISES (BHOPAL)*\n` +
      `----------------------------------------\n` +
      `🏛️ *Project Reference:* ${project.title}\n` +
      `🏷️ *Category:* ${project.category}\n` +
      `📍 *Location:* ${project.location}\n` +
      `📐 *Dimensions:* ${project.dimensions || 'Custom Opening'}\n` +
      `🧱 *Specifications:* ${project.specs}\n` +
      `----------------------------------------\n` +
      `Hello, I would like to get a similar architectural design and quotation for my property.`;

    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="projects" className="py-24 bg-cream-50 relative overflow-hidden border-b border-cream-300/60">
      {/* Ambient background accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-deep-red/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cream-200 border border-dark-brown/10 shadow-sm mb-4">
            <Sparkles className="w-4 h-4 text-deep-red" />
            <span className="text-xs font-bold uppercase tracking-widest text-dark-brown">
              Architectural & Industrial Showcase
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark-brown tracking-tight">
            Mastercrafted Projects in Bhopal
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-dark-brown/75 font-normal">
            Explore our curated masonry portfolio of bespoke CNC laser cut villa gates, automated Maxwell motor rolling shutters, and heavy steel structures.
          </p>
        </div>

        {/* Filter Tabs Bar with Animated Pill */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-14">
          {categories.map((cat) => {
            const count = cat.key === 'all' 
              ? PROJECTS.length 
              : PROJECTS.filter(p => p.categoryKey === cat.key).length;
            const isActive = activeCategory === cat.key;

            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 flex items-center space-x-1.5 ${
                  isActive
                    ? 'text-cream shadow-md'
                    : 'text-dark-brown/75 hover:text-dark-brown bg-cream-200/80 hover:bg-cream-300'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 bg-dark-brown rounded-full -z-10 shadow-luxury"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-deep-red text-cream-100' : 'bg-cream-300/80 text-dark-brown/60'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* High-End Masonry Layout (Multi-Column Staggered Grid) */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              // Determine card height / aspect ratio based on project aspect property
              const isTall = project.aspect === 'tall';
              const isWide = project.aspect === 'wide';

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="break-inside-avoid group relative rounded-3xl overflow-hidden bg-dark-brown shadow-luxury hover:shadow-2xl transition-all duration-500 cursor-pointer border border-dark-brown-border"
                  onClick={() => setSelectedProjectIndex(index)}
                >
                  {/* Card Image with Custom Aspect Ratio */}
                  <div className={`relative w-full overflow-hidden ${
                    isTall ? 'h-96' : isWide ? 'h-64 sm:h-72' : 'h-80'
                  }`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85";
                      }}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    
                    {/* Dark Cinematic Gradient Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-brown via-dark-brown/40 to-transparent group-hover:via-dark-brown/25 transition-all duration-300"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-dark-brown/85 backdrop-blur-md text-cream border border-cream/20 shadow-md">
                        {project.category}
                      </span>
                      
                      <div className="flex items-center space-x-2">
                        {project.year && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-dark-brown-surface/80 backdrop-blur-md text-cream-300 border border-cream/15">
                            {project.year}
                          </span>
                        )}
                        <div className="w-8 h-8 rounded-full bg-deep-red/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                      <div className="flex items-center text-xs text-cream-300 font-medium mb-1">
                        <MapPin className="w-3.5 h-3.5 text-deep-red-light mr-1 shrink-0" />
                        <span>{project.location}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-gold-light transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs text-cream-300/90 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-cream/15 flex items-center justify-between text-[11px]">
                        <span className="text-gold-light font-semibold truncate max-w-[170px]">
                          {project.client}
                        </span>
                        <span className="inline-flex items-center font-bold text-cream group-hover:text-white transition-colors">
                          View Specs
                          <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Deluxe Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
              onClick={(e) => {
                if (e.target === e.currentTarget) setSelectedProjectIndex(null);
              }}
            >
              <div className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-dark-brown text-cream border border-dark-brown-border shadow-2xl overflow-hidden flex flex-col lg:flex-row">
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProjectIndex(null)}
                  className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-dark-brown-surface/90 text-cream hover:text-white border border-cream/20 backdrop-blur-md shadow-lg transition-transform active:scale-95"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Lightbox Left: Main Image Canvas & Navigation Controls (7 Cols on lg) */}
                <div className="relative lg:w-3/5 h-72 sm:h-96 lg:h-auto min-h-[320px] bg-dark-brown-card flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedProject.id}
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85";
                      }}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  
                  {/* Subtle Image Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-dark-brown/80 via-transparent to-transparent pointer-events-none"></div>

                  {/* Previous / Next Arrow Controls */}
                  <button
                    onClick={handlePrevProject}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-dark-brown-surface/85 text-cream hover:text-white border border-cream/20 backdrop-blur-md shadow-lg hover:scale-105 transition-all"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNextProject}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-dark-brown-surface/85 text-cream hover:text-white border border-cream/20 backdrop-blur-md shadow-lg hover:scale-105 transition-all"
                    aria-label="Next project"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Counter Badge */}
                  <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-dark-brown/85 backdrop-blur-md text-[11px] font-mono text-cream-300 border border-cream/15">
                    {selectedProjectIndex + 1} of {filteredProjects.length}
                  </div>
                </div>

                {/* Lightbox Right: Detailed Architectural & Technical Specs (2/5 on lg) */}
                <div className="lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-full space-y-6">
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-deep-red text-cream-100 shadow-sm">
                        {selectedProject.category}
                      </span>
                      {selectedProject.year && (
                        <span className="text-xs text-cream-400 font-medium">
                          Completed {selectedProject.year}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                      {selectedProject.title}
                    </h3>

                    <div className="flex items-center text-xs text-cream-300 font-medium">
                      <MapPin className="w-4 h-4 text-deep-red-light mr-1.5 shrink-0" />
                      <span>{selectedProject.location}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-cream-300 leading-relaxed pt-1">
                      {selectedProject.description}
                    </p>

                    {/* Detailed Specifications Box */}
                    <div className="mt-4 p-4 rounded-2xl bg-dark-brown-surface border border-dark-brown-border space-y-2.5 text-xs">
                      <div className="font-serif text-xs font-bold uppercase tracking-wider text-gold-light border-b border-dark-brown-border pb-2 flex items-center">
                        <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                        Engineering Specifications
                      </div>

                      {selectedProject.dimensions && (
                        <div className="flex justify-between text-cream-300">
                          <span className="text-cream-400">Dimensions:</span>
                          <span className="font-bold text-cream">{selectedProject.dimensions}</span>
                        </div>
                      )}

                      {selectedProject.materials && (
                        <div className="flex justify-between text-cream-300">
                          <span className="text-cream-400">Materials:</span>
                          <span className="font-bold text-cream text-right truncate max-w-[170px]">{selectedProject.materials}</span>
                        </div>
                      )}

                      <div className="flex justify-between text-cream-300">
                        <span className="text-cream-400">Hardware & Motor:</span>
                        <span className="font-bold text-gold-light text-right">{selectedProject.specs}</span>
                      </div>

                      <div className="flex justify-between text-cream-300">
                        <span className="text-cream-400">Client Scope:</span>
                        <span className="font-bold text-cream">{selectedProject.client}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions & WhatsApp Consultation */}
                  <div className="pt-4 border-t border-dark-brown-border space-y-2.5">
                    <button
                      onClick={() => handleProjectWhatsApp(selectedProject)}
                      className="w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 shadow-md transition-all flex items-center justify-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      <span>Enquire For Similar Design (WhatsApp)</span>
                    </button>

                    <button
                      onClick={() => {
                        const title = selectedProject.title;
                        setSelectedProjectIndex(null);
                        onOpenQuote(title);
                      }}
                      className="w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider text-cream bg-dark-brown-surface hover:bg-dark-brown-light border border-cream/20 transition-all text-center"
                    >
                      Book Free Bhopal Laser Measurement
                    </button>
                  </div>

                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
