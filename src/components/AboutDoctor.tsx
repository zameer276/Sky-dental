/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Smile, MessageSquare, Calendar, Star, Users, Award } from 'lucide-react';
import { clinicInfo } from '../data';
import doctorImage from '../assets/images/dr_syed_mukaram_ali_1780137059177.png';

interface AboutDoctorProps {
  onOpenBooking: () => void;
}

export default function AboutDoctor({ onOpenBooking }: AboutDoctorProps) {
  
  const professionalCore = [
    { title: "Expert Dental Care", desc: "Rigorous attention to root safety, anatomical alignment, and custom ceramic fits.", icon: Award },
    { title: "Modern Treatment Methods", desc: "Using advanced rotary motors, digital diagnostic sensors, and UV compound light bonding.", icon: Sparkles },
    { title: "Friendly Consultation", desc: "Patient dental anxieties are addressed gently with unhurried explanatory diagnostics.", icon: Smile },
    { title: "Patient Satisfaction", desc: "Over 4,300+ successfully completed treatments with stellar testimonials.", icon: Users },
  ];

  return (
    <section className="py-16 bg-white overflow-hidden" id="about-doctor">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Doctor Portrait Left column */}
          <div className="lg:col-span-5 relative" id="doctor-profile-image-col">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative max-w-[420px] mx-auto"
            >
              
              {/* Backglow gradient */}
              <div className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-sky-300 to-sky-100 opacity-30 blur-2xl" />

              {/* Doctor Avatar Card */}
              <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-slate-50 p-3 shadow-xl">
                <img
                  src={doctorImage}
                  alt="Dr. Syed Mukaram Ali Chief Dentist at Sky Dental Clinic Hyderabad"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-square object-cover rounded-2xl"
                  id="doctor-avatar-img"
                />
                
                {/* Embedded Floating Trust Card inside image wrapper */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-xl p-3 border border-sky-100/50 flex items-center justify-between shadow-lg">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 leading-tight">Dr. Syed Mukaram Ali</h4>
                    <p className="text-[10px] text-sky-600 font-bold tracking-wider uppercase mt-0.5">Chief Dentist, B.D.S</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white">
                    <Shield className="h-5 w-5" />
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

          {/* Doctor Content Right column */}
          <div className="lg:col-span-7 flex flex-col items-start" id="doctor-profile-content-col">
            
            <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block mb-3">
              Clinical Director
            </span>
            
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Meet Dr. Syed Mukaram Ali
            </h2>
            
            <p className="text-sm font-bold text-sky-600 tracking-wide uppercase mt-1">
              B.D.S — Highly Trusted Dentist in Malakpet, Hyderabad
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4 max-w-xl">
              Dr. Syed Mukaram Ali believes that every family deserves gentle, modern dental treatments with upfront affordable pricing. Utilizing precise computer-guided sterilization protocols alongside high-grade cosmetic dental composites, he ensures the highest level of clinic hygiene and successful treatment outcomes.
            </p>

            {/* Specialties Grid (4 features requested by prompt) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 w-full" id="doctor-specialtics-grid">
              {professionalCore.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex gap-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100 hover:border-sky-50 transition-colors">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-850 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Call to action panel */}
            <div className="mt-8 flex flex-col sm:flex-row w-full sm:w-auto gap-3 border-t border-slate-100 pt-6">
              <button
                onClick={onOpenBooking}
                className="rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-3.5 text-xs font-bold text-white shadow-md shadow-sky-500/15 hover:from-sky-600 hover:to-sky-700 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                id="doc-cta-book-btn"
              >
                <Calendar className="h-4.5 w-4.5" />
                Book Consultation
              </button>
              
              <a
                href={clinicInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-200 hover:bg-slate-50 px-6 py-3.5 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
                id="doc-cta-whatsapp-btn"
              >
                <MessageSquare className="h-4.5 w-4.5 text-emerald-500 fill-emerald-50" />
                Chat Personally
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
