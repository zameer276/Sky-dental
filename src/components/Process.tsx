/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Stethoscope, ClipboardList, Smile, ArrowRight } from 'lucide-react';
import { treatmentProcess } from '../data';

export default function Process() {
  
  const getStepIcon = (num: number) => {
    switch (num) {
      case 1:
        return <Calendar className="h-6 w-6 text-white" />;
      case 2:
        return <Stethoscope className="h-6 w-6 text-white" />;
      case 3:
        return <ClipboardList className="h-6 w-6 text-white" />;
      case 4:
        return <Smile className="h-6 w-6 text-white" />;
      default:
        return <Smile className="h-6 w-6 text-white" />;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50 border-b border-sky-50" id="process">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block">
            Simple Workflow
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-3">
            Your Treatment Journey at Sky Dental
          </h2>
          <p className="text-slate-500 font-medium text-sm mt-2 max-w-lg mx-auto">
            Review our straightforward 4-step protocol designed to give you a stress-free experience.
          </p>
        </div>

        {/* Process Timeline Grid */}
        <div className="relative" id="process-timeline-wrapper">
          {/* Connecting line (Desktop only) */}
          <div className="absolute top-1/2 left-4 right-4 hidden lg:block h-0.5 bg-sky-100 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10" id="process-steps-grid">
            {treatmentProcess.map((step, idx) => {
              return (
                <motion.div
                  key={step.stepNumber}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group bg-white lg:bg-transparent rounded-2xl p-6 lg:p-0 border border-slate-100 lg:border-none shadow-xs lg:shadow-none"
                  id={`process-step-node-${step.stepNumber}`}
                >
                  
                  {/* Step Icon circle and counter */}
                  <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
                    {getStepIcon(step.stepNumber)}
                    
                    {/* Circle badge count label */}
                    <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white border-2 border-white shadow-xs">
                      {step.stepNumber}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-base font-extrabold text-slate-905 group-hover:text-sky-600 transition-colors">
                    {step.title}
                  </h3>

                  {/* description */}
                  <p className="text-xs text-slate-500 mt-2.5 leading-relaxed max-w-[240px]">
                    {step.description}
                  </p>

                  {/* Arrow indicating progression on md layout */}
                  {idx < 3 && (
                    <div className="hidden md:block lg:hidden absolute top-12 right-2 transform translate-x-1/2 text-sky-200">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
