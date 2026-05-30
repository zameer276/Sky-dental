/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { servicesData } from '../data';

interface ServicesProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const [expandedSvcId, setExpandedSvcId] = useState<string | null>(null);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSvcId(expandedSvcId === id ? null : id);
  };

  const getSvcIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clipboard':
        return <Icons.ClipboardSignature className="h-6 w-6 text-sky-500" />;
      case 'Sparkles':
        return <Icons.Sparkles className="h-6 w-6 text-sky-500" />;
      case 'HeartPulse':
        return <Icons.HeartPulse className="h-6 w-6 text-sky-500 animate-pulse" />;
      case 'Grid':
        return <Icons.LayoutGrid className="h-6 w-6 text-sky-500" />;
      case 'Layers':
        return <Icons.Layers className="h-6 w-6 text-sky-500" />;
      case 'Smile':
        return <Icons.Smile className="h-6 w-6 text-sky-500" />;
      case 'Crown':
        return <Icons.Crown className="h-6 w-6 text-sky-500" />;
      case 'Scissors':
        return <Icons.Scissors className="h-6 w-6 text-sky-500" />;
      case 'Briefcase':
        return <Icons.Briefcase className="h-6 w-6 text-sky-500" />;
      case 'AlertCircle':
        return <Icons.AlertCircle className="h-6 w-6 text-red-500 animate-bounce" />;
      default:
        return <Icons.Activity className="h-6 w-6 text-sky-500" />;
    }
  };

  return (
    <section className="py-16 bg-white border-b border-sky-100" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block">
            Clinical Portfolio
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-3">
            Our Dental Treatments & Services
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Providing full restorative and cosmetic oral medicine using high-grade biocompatible materials.
          </p>
        </div>

        {/* 10 Services Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid-wrapper">
          {servicesData.map((svc, idx) => {
            const isExpanded = expandedSvcId === svc.id;
            const isEmergency = svc.id === "emergency_care";

            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.4) }}
                className={`relative rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 ${
                  isEmergency 
                    ? "border-red-100 bg-red-50/10 shadow-sm hover:shadow-md hover:border-red-200" 
                    : "border-slate-100 bg-[#fbfdf2]/10 hover:bg-slate-50/40 shadow-xs hover:shadow-md hover:border-sky-100"
                }`}
                id={`service-card-${svc.id}`}
              >
                {/* Main Card Data */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* Icon container */}
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl p-2.5 ${
                      isEmergency ? "bg-red-50 text-red-600" : "bg-sky-50 text-sky-600"
                    }`}>
                      {getSvcIcon(svc.iconName)}
                    </div>

                    {/* Quick Badge */}
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isEmergency ? "bg-red-100 text-red-700" : "bg-slate-50 text-slate-600"
                    }`}>
                      {isEmergency ? "24/7 Priority" : "Affordable Care"}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-lg font-bold text-slate-950 mb-1.5 leading-tight">
                    {svc.title}
                  </h3>

                  {/* Standard Short Description */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {svc.description}
                  </p>

                  {/* Accordion Detailed View */}
                  <div className="overflow-hidden mt-3 text-left">
                    <button
                      onClick={(e) => toggleExpand(svc.id, e)}
                      className="text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors flex items-center gap-1 cursor-pointer"
                      id={`learn-more-${svc.id}`}
                    >
                      {isExpanded ? "Hide Details" : "Learn More & Process..."}
                      <Icons.ChevronDown className={`h-3.5 w-3.5 transform transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-[11px] text-slate-500 leading-relaxed pt-2.5 border-t border-slate-100 mt-2"
                        >
                          {svc.longDescription}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Card CTAs Footer */}
                <div className="mt-5 pt-3 border-t border-slate-150/10 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-medium text-slate-400">
                    Est. Slot Time: 30-45 mins
                  </span>
                  
                  <button
                    onClick={() => onOpenBooking(svc.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold transition-all duration-300 cursor-pointer ${
                      isEmergency 
                        ? "bg-red-500 text-white hover:bg-red-650 shadow-sm" 
                        : "bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white"
                    }`}
                    id={`book-service-${svc.id}`}
                  >
                    {isEmergency ? "Emergency Triage" : "Book Now"}
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
