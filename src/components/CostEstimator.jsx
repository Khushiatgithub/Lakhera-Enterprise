import React, { useState, useMemo } from 'react';
import { ESTIMATOR_CONFIG, COMPANY_INFO } from '../data/content';
import { Calculator, MessageSquare, Check, Sparkles, Sliders, Shield, Zap, ArrowRight, RefreshCw, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CostEstimator({ onOpenQuote }) {
  // Dimension States (in Feet)
  const [width, setWidth] = useState(12);
  const [height, setHeight] = useState(10);

  // Material & Operation States
  const [selectedMaterialId, setSelectedMaterialId] = useState(ESTIMATOR_CONFIG.materials[1].id); // 20G by default
  const [selectedOperationId, setSelectedOperationId] = useState(ESTIMATOR_CONFIG.operationTypes[1].id); // Maxwell 300 by default

  // Add-ons State
  const [selectedAddOns, setSelectedAddOns] = useState({
    'bottom-lock': true,
    'hood-cover': true,
    'sensor-safety': false,
  });

  // Calculation Logic
  const calculation = useMemo(() => {
    const area = Math.max(1, Number(width) * Number(height));
    const material = ESTIMATOR_CONFIG.materials.find(m => m.id === selectedMaterialId) || ESTIMATOR_CONFIG.materials[0];
    const operation = ESTIMATOR_CONFIG.operationTypes.find(o => o.id === selectedOperationId) || ESTIMATOR_CONFIG.operationTypes[0];

    // Base curtain cost
    const curtainCost = Math.round(area * material.ratePerSqFt);

    // Motor / Drive cost
    const motorCost = operation.cost;

    // Addons cost
    let addOnsCost = 0;
    if (selectedAddOns['bottom-lock']) addOnsCost += 1200;
    if (selectedAddOns['hood-cover']) addOnsCost += Math.round(Number(width) * 180);
    if (selectedAddOns['sensor-safety']) addOnsCost += 3500;

    // Labor, fitting brackets, heavy guide channels & GST estimate
    const fabricationAndFitting = Math.round((curtainCost + motorCost) * 0.12 + 1500);

    const subTotal = curtainCost + motorCost + addOnsCost + fabricationAndFitting;
    const minEstimate = Math.round(subTotal * 0.96 / 100) * 100;
    const maxEstimate = Math.round(subTotal * 1.08 / 100) * 100;

    return {
      area,
      material,
      operation,
      curtainCost,
      motorCost,
      addOnsCost,
      fabricationAndFitting,
      minEstimate,
      maxEstimate,
    };
  }, [width, height, selectedMaterialId, selectedOperationId, selectedAddOns]);

  const toggleAddOn = (id) => {
    setSelectedAddOns(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // WhatsApp Message Generator
  const generateWhatsAppMessage = () => {
    const addOnNames = Object.keys(selectedAddOns)
      .filter(k => selectedAddOns[k])
      .map(k => ESTIMATOR_CONFIG.addOns.find(a => a.id === k)?.name)
      .filter(Boolean)
      .join(', ') || 'None';

    const msg = `*LAKHERA ENTERPRISES (BHOPAL) - ROLLING SHUTTER ESTIMATE*\n` +
      `----------------------------------------\n` +
      `📐 *Dimensions:* ${width} ft (W) × ${height} ft (H) = *${calculation.area} sq.ft*\n` +
      `🧱 *Material:* ${calculation.material.name}\n` +
      `⚙️ *Operation:* ${calculation.operation.name}\n` +
      `➕ *Add-ons:* ${addOnNames}\n` +
      `💰 *Estimated Price Range:* ₹ ${calculation.minEstimate.toLocaleString('en-IN')} - ₹ ${calculation.maxEstimate.toLocaleString('en-IN')}\n` +
      `📍 *Location:* Bhopal / MP\n` +
      `----------------------------------------\n` +
      `Hi Lakhera Enterprises, please review this configuration and provide a formal quote / schedule a free laser measurement at our site.`;

    return encodeURIComponent(msg);
  };

  const handleSendToWhatsApp = () => {
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
  };

  const handleReset = () => {
    setWidth(12);
    setHeight(10);
    setSelectedMaterialId(ESTIMATOR_CONFIG.materials[1].id);
    setSelectedOperationId(ESTIMATOR_CONFIG.operationTypes[1].id);
    setSelectedAddOns({
      'bottom-lock': true,
      'hood-cover': true,
      'sensor-safety': false,
    });
  };

  return (
    <section id="estimator" className="py-28 bg-dark-brown text-cream relative overflow-hidden border-b border-dark-brown-border">
      {/* Cinematic ambient background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-deep-red/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-burgundy/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-dark-brown-surface border border-gold/30 shadow-sm mb-4">
            <Calculator className="w-3.5 h-3.5 text-gold-light" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
              Interactive Architectural Estimator
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-cream tracking-tight">
            Rolling Shutter Cost Estimator
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-cream-300 font-light">
            Specify opening dimensions, Tata/Jindal prime material gauges, and Maxwell automation drives for a live turnkey price estimate.
          </p>
        </div>

        {/* Main 2-Column Calculator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Interactive Inputs & Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-8 bg-dark-brown-surface/90 p-6 sm:p-9 rounded-3xl border border-dark-brown-border/80 shadow-2xl backdrop-blur-md">
            
            {/* 1. Dimension Inputs */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-xs font-bold uppercase tracking-wider text-cream flex items-center">
                  <Sliders className="w-3.5 h-3.5 mr-2 text-deep-red-light" />
                  1. Shutter Dimensions (Opening Span)
                </label>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-burgundy/40 text-gold-light border border-gold/30">
                  Total Area: {calculation.area} sq.ft
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Width Slider & Input */}
                <div className="p-4 rounded-2xl bg-dark-brown-card border border-dark-brown-border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-cream-300">Width (Span)</span>
                    <div className="flex items-center space-x-1">
                      <input
                        type="number"
                        min="4"
                        max="40"
                        value={width}
                        onChange={(e) => setWidth(Math.max(1, Number(e.target.value)))}
                        className="w-16 px-2 py-1 text-center font-bold text-cream bg-dark-brown-surface border border-cream/20 rounded-lg text-xs focus:outline-none focus:border-deep-red-light"
                      />
                      <span className="text-xs text-cream-400 font-semibold">Feet</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="35"
                    step="0.5"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full h-2 bg-dark-brown-border rounded-lg appearance-none cursor-pointer accent-deep-red-light"
                  />
                  <div className="flex justify-between text-[10px] text-cream-400 mt-1">
                    <span>4 ft</span>
                    <span>15 ft</span>
                    <span>35 ft</span>
                  </div>
                </div>

                {/* Height Slider & Input */}
                <div className="p-4 rounded-2xl bg-dark-brown-card border border-dark-brown-border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-cream-300">Height (Clearance)</span>
                    <div className="flex items-center space-x-1">
                      <input
                        type="number"
                        min="4"
                        max="30"
                        value={height}
                        onChange={(e) => setHeight(Math.max(1, Number(e.target.value)))}
                        className="w-16 px-2 py-1 text-center font-bold text-cream bg-dark-brown-surface border border-cream/20 rounded-lg text-xs focus:outline-none focus:border-deep-red-light"
                      />
                      <span className="text-xs text-cream-400 font-semibold">Feet</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="25"
                    step="0.5"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full h-2 bg-dark-brown-border rounded-lg appearance-none cursor-pointer accent-deep-red-light"
                  />
                  <div className="flex justify-between text-[10px] text-cream-400 mt-1">
                    <span>4 ft</span>
                    <span>12 ft</span>
                    <span>25 ft</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Material Grade Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-cream flex items-center mb-3">
                <Shield className="w-3.5 h-3.5 mr-2 text-deep-red-light" />
                2. Select Shutter Slat Material & Gauge
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ESTIMATOR_CONFIG.materials.map((mat) => {
                  const isSelected = selectedMaterialId === mat.id;
                  return (
                    <div
                      key={mat.id}
                      onClick={() => setSelectedMaterialId(mat.id)}
                      className={`p-3.5 rounded-2xl cursor-pointer transition-all border ${
                        isSelected
                          ? 'bg-deep-red/25 border-deep-red shadow-red-glow text-white'
                          : 'bg-dark-brown-card border-dark-brown-border text-cream-300 hover:border-cream/30'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-semibold text-xs text-cream">{mat.name}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                          isSelected ? 'bg-deep-red text-cream-50' : 'bg-dark-brown-surface text-cream-400'
                        }`}>
                          {mat.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-cream-400 mt-1 line-clamp-1">{mat.desc}</p>
                      <div className="mt-2 text-xs font-bold text-gold-light">
                        ₹ {mat.ratePerSqFt} <span className="text-[10px] text-cream-400 font-normal">/ sq.ft</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Operation Mode & Automation */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-cream flex items-center mb-3">
                <Zap className="w-3.5 h-3.5 mr-2 text-gold-light" />
                3. Operation Type & Maxwell Automation Drive
              </label>

              <div className="space-y-2.5">
                {ESTIMATOR_CONFIG.operationTypes.map((op) => {
                  const isSelected = selectedOperationId === op.id;
                  return (
                    <div
                      key={op.id}
                      onClick={() => setSelectedOperationId(op.id)}
                      className={`p-3.5 rounded-2xl cursor-pointer transition-all border flex items-center justify-between ${
                        isSelected
                          ? 'bg-burgundy/35 border-gold/60 shadow-gold-glow text-white'
                          : 'bg-dark-brown-card border-dark-brown-border text-cream-300 hover:border-cream/30'
                      }`}
                    >
                      <div className="flex-1 pr-3">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-xs text-cream">{op.name}</span>
                          {op.cost > 0 && (
                            <span className="text-[9px] px-2 py-0.5 rounded bg-dark-brown-surface text-gold-light font-bold border border-gold/20">
                              Maxwell Genuine
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-cream-400 mt-0.5">{op.desc}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-xs font-bold text-gold-light">
                          {op.cost === 0 ? 'Included (Manual)' : `+ ₹ ${op.cost.toLocaleString('en-IN')}`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Optional Security Add-Ons */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-cream flex items-center mb-3">
                <Sparkles className="w-3.5 h-3.5 mr-2 text-deep-red-light" />
                4. Essential Accessories & Security Hardware
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ESTIMATOR_CONFIG.addOns.map((add) => {
                  const isChecked = selectedAddOns[add.id];
                  return (
                    <div
                      key={add.id}
                      onClick={() => toggleAddOn(add.id)}
                      className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center space-x-2.5 ${
                        isChecked
                          ? 'bg-deep-red/25 border-deep-red-light text-cream-50'
                          : 'bg-dark-brown-card border-dark-brown-border text-cream-400 hover:border-cream/30'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isChecked ? 'bg-deep-red border-cream text-white' : 'border-cream/30'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-medium text-cream">{add.name}</div>
                        <div className="text-[10px] text-gold-light font-bold">
                          {add.cost ? `₹ ${add.cost.toLocaleString('en-IN')}` : `₹ ${add.costPerFt}/ft`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reset */}
            <div className="flex justify-end pt-1">
              <button
                onClick={handleReset}
                className="text-xs text-cream-400 hover:text-cream flex items-center transition-colors"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Reset Parameters
              </button>
            </div>

          </div>

          {/* Right Column: Live Estimate Summary & WhatsApp CTA (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            
            {/* Main Total Estimation Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-dark-brown-card via-dark-brown-surface to-dark-brown-card border border-gold/35 shadow-luxury-dark relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-deep-red text-cream-100 shadow-md">
                  Live Bhopal Estimate
                </span>
              </div>

              <div className="text-xs font-semibold uppercase tracking-widest text-cream-400">
                Estimated Turnkey Investment
              </div>

              <div className="mt-3 font-serif text-3xl sm:text-4xl font-extrabold text-gold-light tracking-tight">
                ₹ {calculation.minEstimate.toLocaleString('en-IN')} - ₹ {calculation.maxEstimate.toLocaleString('en-IN')}
              </div>

              <p className="text-xs text-cream-300/80 mt-1">
                *Approximate turnkey fabrication including shutter curtain, brackets, springs, motor kit & Bhopal installation.
              </p>

              {/* Itemized Specification Breakdown */}
              <div className="mt-6 pt-5 border-t border-dark-brown-border space-y-2.5 text-xs">
                <div className="flex justify-between text-cream-300">
                  <span>Curtain Area ({width} × {height} ft):</span>
                  <span className="font-bold text-cream">{calculation.area} sq.ft</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>Selected Slat Grade:</span>
                  <span className="font-bold text-cream truncate max-w-[170px]">{calculation.material.name}</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>Curtain Cost Estimate:</span>
                  <span className="font-bold text-cream">₹ {calculation.curtainCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>Automation / Motor:</span>
                  <span className="font-bold text-gold-light">
                    {calculation.motorCost === 0 ? 'Manual Spring' : `₹ ${calculation.motorCost.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>Selected Accessories:</span>
                  <span className="font-bold text-cream">₹ {calculation.addOnsCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-cream-300">
                  <span>Fitting & Brackets:</span>
                  <span className="font-bold text-cream">₹ {calculation.fabricationAndFitting.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Primary Action: Direct WhatsApp Quote Send */}
              <div className="mt-7 space-y-3">
                <button
                  onClick={handleSendToWhatsApp}
                  className="w-full py-4 px-5 rounded-2xl font-bold uppercase tracking-wider text-xs sm:text-sm text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Send Estimate to WhatsApp (+91 Bhopal)</span>
                </button>

                <button
                  onClick={onOpenQuote}
                  className="w-full py-3.5 px-5 rounded-2xl font-bold text-xs uppercase tracking-wider text-cream bg-dark-brown-surface hover:bg-dark-brown-light border border-gold/30 transition-all flex items-center justify-center"
                >
                  <FileText className="w-3.5 h-3.5 mr-2 text-deep-red-light" />
                  Book Free On-Site Laser Measurement
                </button>
              </div>

              {/* Trust Tag */}
              <div className="mt-5 pt-4 border-t border-dark-brown-border/60 flex items-center justify-center space-x-2 text-[11px] text-cream-400">
                <Shield className="w-3.5 h-3.5 text-gold-light" />
                <span>5-Year Structural Warranty • 2-Year Maxwell Motor Warranty</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
