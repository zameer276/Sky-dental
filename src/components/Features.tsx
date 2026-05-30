/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { whyChooseUsData } from '../data';

export default function Features() {
  
  // Icon mapping resolver helper
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Icons.Award className="h-6 w-6 text-sky-500" />;
      case 'Stethoscope':
        return <Icons.Stethoscope className="h-6 w-6 text-sky-500" />;
      case 'Heart':
        return <Icons.Heart className="h-6 w-6 text-sky-500" fill="#0ea5e9" fillOpacity={0.15} />;
      case 'Activity':
        return <Icons.Activity className="h-6 w-6 text-sky-500" />;
      case 'ShieldCheck':
        return <Icons.ShieldCheck className="h-6 w-6 text-sky-500" />;
      case 'Sparkles':
        return <Icons.Sparkles className="h-6 w-6 text-sky-500" />;
      default:
        return <Icons.Clipboard className="h-6 w-6 text-sky-500" />;
    }
  };

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100" id="why-us">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block">
            Clinical Distinction
          </span>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-3">
            Why Trusted by Families of Malakpet
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Providing oral medicine excellence under Dr. Syed Mukaram Ali with absolute hygiene, cost transparency, and zero pain protocols.
          </p>
        </div>

        {/* Feature Cards Grid (6 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="why-us-grid">
          {whyChooseUsData.map((item, idx) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-sky-100 transition-all duration-300"
              >
                {/* Hover line element */}
                <div className="absolute top-0 left-0 w-2 h-full bg-slate-100 group-hover:bg-gradient-to-b group-hover:from-sky-400 group-hover:to-sky-500 transition-colors duration-300" />
                
                <div className="pl-4">
                  {/* Icon Wrapper */}
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 group-hover:bg-sky-500/10 transition-colors duration-300">
                    {renderIcon(item.icon)}
                  </div>

                  {/* Card Content */}
                  <h3 className="font-heading text-lg font-bold text-slate-800 group-hover:text-sky-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
