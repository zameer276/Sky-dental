/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Phone, X, AlertCircle, Sparkles, HeartHandshake, Check } from 'lucide-react';
import { clinicInfo } from '../data';

interface StickyControlsProps {
  onOpenBooking: () => void;
}

export default function StickyControls({ onOpenBooking }: StickyControlsProps) {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [hasShownExit, setHasShownExit] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if user has not yet seen exit popup, and cursor moves above top viewport boundary
      if (!hasShownExit && e.clientY < 20) {
        setShowExitPopup(true);
        setHasShownExit(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasShownExit]);

  // Handle CTA inside exit popup
  const handleExitCTA = () => {
    setShowExitPopup(false);
    onOpenBooking();
  };

  return (
    <>
      {/* Sticky Bottom Actions Ring (Mobile & Desktop) */}
      <div className="fixed bottom-6 right-6 z-45 flex flex-col gap-3" id="sticky-floater-actions">
        
        {/* Floating Call Button */}
        <a
          href={`tel:${clinicInfo.phoneNumber}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/30 hover:bg-sky-600 transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Direct Call Clinic"
          id="sticky-call-btn"
        >
          <Phone className="h-5.5 w-5.5 animate-pulse" />
          {/* Label tooltip (Desktop only) */}
          <span className="absolute right-14 scale-0 group-hover:scale-100 transition-transform origin-right bg-slate-900 text-white text-[10px] font-bold py-1 px-3 rounded-lg shadow-md whitespace-nowrap">
            Call Clinic Now
          </span>
        </a>

        {/* Sticky WhatsApp Assistant Button */}
        <a
          href={clinicInfo.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/35 hover:bg-emerald-600 transition-all hover:scale-110 active:scale-95 group relative"
          aria-label="Chat with Dr. Syed on WhatsApp"
          id="sticky-whatsapp-btn"
        >
          <MessageSquare className="h-7 w-7 fill-white/10" />
          
          {/* Notification Ping dot */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 text-[8px] font-black items-center justify-center text-white">1</span>
          </span>

          {/* Label tooltip (Desktop only) */}
          <span className="absolute right-16 scale-0 group-hover:scale-100 transition-transform origin-right bg-emerald-600 text-white text-[10px] font-extrabold py-1.5 px-3.5 rounded-xl shadow-md whitespace-nowrap flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping"></span>
            WhatsApp Dr. Syed
          </span>
        </a>

      </div>

      {/* Exit Intent Dialog sheet */}
      <AnimatePresence>
        {showExitPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExitPopup(false)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
              id="exit-backdrop"
            />

            {/* Exit intent box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white border border-sky-100 p-6 md:p-8 shadow-2xl text-center"
              id="exit-dialog-wrapper"
            >
              <button
                onClick={() => setShowExitPopup(false)}
                className="absolute top-4 right-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Dismiss Offer"
                id="exit-dismiss-btn"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Icon badge container */}
              <div className="mx-auto h-14 w-14 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center mb-5 border border-sky-100 animate-pulse">
                <Sparkles className="h-7 w-7" />
              </div>

              {/* Teaser Headline */}
              <h3 className="font-heading text-xl font-extrabold text-slate-900 mb-2">
                Leaving So Soon?
              </h3>
              
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto mb-6">
                Your Smile deserves local clinical expertise! Claim a priority slot or get instant answers to your symptoms directly on WhatsApp.
              </p>

              {/* Bullets outline of value propositions */}
              <div className="bg-sky-50 rounded-2xl p-4 mb-6 text-left space-y-2 border border-sky-100/50">
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-bold">
                  <Check className="h-4 w-4 text-sky-600 shrink-0" />
                  <span>Free Visual Checkup Quote</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-bold">
                  <Check className="h-4 w-4 text-sky-600 shrink-0" />
                  <span>Dr. Syed's Personal Dental Opinion</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-bold">
                  <Check className="h-4 w-4 text-sky-600 shrink-0" />
                  <span>Priority WhatsApp scheduling</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <a
                  href={clinicInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowExitPopup(false)}
                  className="w-full rounded-xl bg-emerald-500 font-extrabold text-xs text-white py-3.5 flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors cursor-pointer shadow-md shadow-emerald-500/10"
                  id="exit-cta-whatsapp"
                >
                  <MessageSquare className="h-4 w-4 fill-white/10" />
                  Quick Chat with Team
                </a>

                <button
                  onClick={handleExitCTA}
                  className="w-full rounded-xl border border-slate-200 bg-white font-bold text-xs text-slate-700 py-3.5 hover:bg-slate-50 transition-colors cursor-pointer"
                  id="exit-cta-book"
                >
                  Book Clinic Slots Instead
                </button>
              </div>

              <p className="text-[10px] text-slate-400 mt-4 font-medium flex items-center justify-center gap-1">
                <HeartHandshake className="h-3 w-3" />
                Sky Dental: Over 4,300+ confident smiles
              </p>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
