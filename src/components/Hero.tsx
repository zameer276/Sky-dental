/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Calendar, Phone, Award, ShieldCheck, HeartPulse, Star } from 'lucide-react';
import { clinicInfo } from '../data';
import heroImage from '../assets/images/hero_dentist_patient_1780137038054.png';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  // SEO Trust badges to show quick impact
  const quickHighlights = [
    { text: "Pain-Free Methods", icon: HeartPulse, color: "text-rose-500 bg-rose-50 border-rose-100" },
    { text: "Advanced Dental Care", icon: Award, color: "text-sky-600 bg-sky-50 border-sky-100" },
    { text: "100% Hyper-Hygienic", icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50 border-emerald-100" }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/50 via-white to-white py-12 lg:py-20" id="hero-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Info Left, Image Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start" id="hero-content-col">
            
            {/* SEO Badge / Reviews highlight */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5"
              id="hero-trust-stars"
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-700">
                4.9/5 Rated Dental Care near Old Malakpet
              </span>
            </motion.div>

            {/* Core Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl leading-[1.08]"
              id="hero-headline"
            >
              Your Smile Deserves the <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-sky-400 to-sky-600 bg-clip-text text-transparent">
                Best Dental Care
              </span>
            </motion.h1>

            {/* Subheadline containing key SEO terms */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
              id="hero-subheadline"
            >
              Expert Dental Treatment by <strong className="text-slate-800">Dr. Syed Mukaram Ali</strong> at <strong className="text-slate-800">SKY DENTAL CLINIC</strong>. Modern Technology, Affordable Care, and Personalized Treatment located conveniently on Old Water Tank Road.
            </motion.p>

            {/* Micro-Highlight trust bubbles */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 flex flex-wrap gap-2.5"
              id="hero-highlight-pills"
            >
              {quickHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${item.color}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {item.text}
                  </span>
                )
              })}
            </motion.div>

            {/* Primary Booking Buttons (High Converting) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto gap-4"
              id="hero-cta-buttons"
            >
              {/* Button: Book Appointment */}
              <button
                onClick={onOpenBooking}
                className="group relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-sky-500/20 hover:shadow-2xl hover:shadow-sky-500/30 hover:from-sky-600 hover:to-sky-700 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                id="hero-book-appointment-btn"
              >
                <Calendar className="h-5 w-5 text-sky-100 group-hover:scale-110 transition-transform" />
                Book Appointment
                <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
              </button>

              {/* Button: WhatsApp Now */}
              <a
                href={clinicInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white hover:bg-slate-50 px-8 py-4 text-sm font-bold text-emerald-600 shadow-sm transition-all duration-300 transform hover:-translate-y-0.5"
                id="hero-whatsapp-now-btn"
              >
                <MessageSquare className="h-5 w-5 fill-emerald-50 text-emerald-600" />
                WhatsApp Now
              </a>
            </motion.div>

            {/* Clinic timing reference badge */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-4 text-xs font-medium text-slate-500 flex items-center gap-1.5"
              id="hero-timing-footnote"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Open Today: 10:00 AM - 9:00 PM • Located opposite Masjid Abu Bakr
            </motion.p>

          </div>

          {/* Right Image Space */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0" id="hero-image-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-[480px] lg:max-w-none"
            >
              
              {/* Background gradient blur */}
              <div className="absolute -inset-2 rounded-3xl bg-sky-200/55 opacity-40 blur-2xl" />

              {/* Patient and Dentist image */}
              <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-2xl p-2.5">
                <img
                  src={heroImage}
                  alt="A professional dentist checking a smiling patient in Sky Dental Clinic Hyderabad"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover rounded-2xl"
                  id="hero-patient-dentist-img"
                />
              </div>

              {/* Absolute Experience Badge */}
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white border border-sky-50 shadow-xl p-4 flex items-center gap-3 max-w-[190px]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white font-bold text-lg">
                  15+
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-tight">Yrs Clinical Experience</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Top Rated Dental Team</p>
                </div>
              </div>

              {/* Absolute Patient Count Badge */}
              <div className="absolute -top-4 -right-4 rounded-2xl bg-white border border-sky-50 shadow-xl p-3.5 flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <div className="h-7 w-7 rounded-full border border-white bg-slate-300 font-bold text-[8px] flex items-center justify-center">SA</div>
                  <div className="h-7 w-7 rounded-full border border-white bg-sky-100 font-bold text-[8px] flex items-center justify-center">FB</div>
                  <div className="h-7 w-7 rounded-full border border-white bg-emerald-100 font-bold text-[8px] flex items-center justify-center text-emerald-800">+4k</div>
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold text-slate-800 leading-none">4,300+ Smiles</h4>
                  <span className="text-[9px] text-emerald-600 font-medium leading-none flex items-center gap-0.5 mt-0.5">★★★★★ Excellent</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
