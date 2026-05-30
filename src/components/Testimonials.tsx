/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';
import { testimonialsData } from '../data';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 bg-white border-b border-sky-50" id="testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block">
            Verified Feedback
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-3">
            What Our Patients Say
          </h2>
          <p className="text-slate-500 font-medium text-sm mt-2 max-w-lg mx-auto">
            Real patient testimonies highlights from families residing in Old Malakpet and surrounding Hyderabad areas.
          </p>
        </div>

        {/* Carousel Framework */}
        <div className="relative max-w-4xl mx-auto px-4 md:px-12" id="testimonials-carousel">
          
          {/* Main Card Viewport */}
          <div className="overflow-hidden rounded-2xl border border-sky-50 bg-[#fafdfc]/40 backdrop-blur-md p-6 md:p-10 shadow-md relative">
            {/* Big quote background */}
            <Quote className="absolute top-6 right-6 h-20 w-20 text-sky-500/5 pointer-events-none transform rotate-180" />
            
            <AnimatePresence mode="wait">
              {testimonialsData.map((item, idx) => {
                if (idx !== activeIdx) return null;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col md:flex-row gap-6 md:items-center"
                    id={`active-testimonial-${item.id}`}
                  >
                    
                    {/* Patient avatar */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="h-20 w-20 rounded-full border-2 border-sky-300 p-1 relative shadow-sm">
                        <img
                          src={item.imageUrl}
                          alt={`${item.name} reviews Sky Dental`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full rounded-full object-cover"
                        />
                        <span className="absolute -bottom-1 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 border border-white text-white">
                          <CheckCircle2 className="h-3 w-3" />
                        </span>
                      </div>
                    </div>

                    {/* Patient review details */}
                    <div className="flex-1 text-center md:text-left">
                      {/* Rating details */}
                      <div className="flex justify-center md:justify-start text-amber-400 gap-0.5 mb-3">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="h-4.5 w-4.5 fill-amber-400" />
                        ))}
                      </div>

                      {/* Literal Review */}
                      <p className="text-sm md:text-base text-slate-700 italic font-medium leading-relaxed">
                        "{item.review}"
                      </p>

                      {/* Demographics */}
                      <div className="mt-4">
                        <h4 className="font-heading text-sm font-extrabold text-slate-900 leading-none">
                          {item.name}
                        </h4>
                        <span className="text-[11px] font-bold text-sky-600 uppercase tracking-wide inline-block mt-1 bg-sky-50 border border-sky-100/50 px-2 py-0.5 rounded-full">
                          Treatment: {item.patientType}
                        </span>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Carousel Arrows (Floating or positioned) */}
          <div className="flex justify-center md:justify-between items-center gap-6 mt-6 md:mt-0 md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-1/2">
            <button
              onClick={handlePrev}
              className="md:-translate-x-6 h-10 w-10 shrink-0 flex items-center justify-center rounded-full border border-sky-100 bg-white shadow-sm hover:shadow-md hover:bg-sky-50 text-sky-600 transition-all cursor-pointer"
              aria-label="Previous testimonial"
              id="testimonial-prev-arrow"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="md:translate-x-6 h-10 w-10 shrink-0 flex items-center justify-center rounded-full border border-sky-100 bg-white shadow-sm hover:shadow-md hover:bg-sky-50 text-sky-600 transition-all cursor-pointer"
              aria-label="Next testimonial"
              id="testimonial-next-arrow"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Indicators Dots */}
          <div className="flex justify-center gap-1.5 mt-4">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 transition-all duration-300 rounded-full ${idx === activeIdx ? "w-6 bg-sky-500" : "w-2 bg-sky-200"}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Global Patient Trust Badges footer */}
        <div className="mt-14 max-w-3xl mx-auto border-t border-slate-100 pt-8 text-center flex flex-wrap justify-center items-center gap-8 md:gap-14" id="testimonials-trust-footer">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-slate-800">4.9</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Google Star Rating</span>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-slate-800">100%</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Sterilization Audited</span>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-2xl font-black text-slate-800">10+ Years</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Clinical Expertise</span>
          </div>
        </div>

      </div>
    </section>
  );
}
