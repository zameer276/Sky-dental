/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageSquare, ShieldCheck, Clock, Check } from 'lucide-react';
import { clinicInfo } from '../data';

export default function WhatsAppCTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-sky-900 to-sky-950 text-white relative overflow-hidden" id="whatsapp-cta-section">
      {/* Visual background vector loops */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-emerald-500/5 blur-2xl pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left Text Block */}
          <div className="md:col-span-7 flex flex-col items-start" id="whatsapp-cta-text-side">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300 uppercase tracking-widest mb-4">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Direct Support Active
            </span>

            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl leading-tight">
              Need Immediate Dental Consultation?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-sky-200/90 leading-relaxed max-w-lg">
              Chat directly with Dr. Syed Mukaram Ali's team and book your appointment instantly. No complex signups — simple, direct WhatsApp communication.
            </p>

            {/* Quick check details to convince user */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 text-xs text-sky-100 font-medium">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-sky-800 rounded-full flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-sky-300" />
                </div>
                <span>Average Response: under 5 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-sky-800 rounded-full flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-sky-300" />
                </div>
                <span>Send reports/images securely</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-sky-800 rounded-full flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-sky-300" />
                </div>
                <span>Verify slot availability live</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 bg-sky-800 rounded-full flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-sky-300" />
                </div>
                <span>Absolute medical privacy</span>
              </div>
            </div>
          </div>

          {/* Right Action Block */}
          <div className="md:col-span-5" id="whatsapp-cta-action-side">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 text-center flex flex-col items-center">
              
              <MessageSquare className="h-10 w-10 text-emerald-400 fill-emerald-500/10 mb-4 animate-bounce" />
              
              <h3 className="text-lg font-bold text-white mb-1">Book via WhatsApp</h3>
              <p className="text-xs text-sky-200 mb-6">Receive priority slots on your phone.</p>

              <a
                href={clinicInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 font-extrabold text-sm text-white px-6 py-4 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 transform hover:-translate-y-0.5"
                id="cta-whatsapp-link-btn"
              >
                <MessageSquare className="h-5 w-5 fill-emerald-50" />
                Book on WhatsApp
              </a>

              <span className="text-[10px] text-sky-300/80 mt-3 flex items-center gap-1 font-medium">
                <Clock className="h-3 w-3" />
                Timings: 10:00 AM - 9:00 PM (Mon-Sat)
              </span>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
