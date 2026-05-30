/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Plus, Minus, Mail, HelpCircle } from 'lucide-react';
import { clinicInfo, faqData } from '../data';

export default function ContactSection() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  const contactCards = [
    {
      title: "Clinic Address",
      text: clinicInfo.address,
      subText: "Near Masjid Abu Bakr & Old Water Tank Road",
      icon: MapPin,
      color: "text-blue-600 bg-blue-50",
      action: {
        label: "Open in Google Maps",
        url: clinicInfo.googleMapsAddressUrl
      }
    },
    {
      title: "Phone & WhatsApp",
      text: clinicInfo.whatsappNumber,
      subText: "Timings: Mon - Sat | 10:00 AM - 09:00 PM",
      icon: Phone,
      color: "text-emerald-600 bg-emerald-50",
      action: {
        label: "WhatsApp Booking Now",
        url: clinicInfo.whatsappLink
      }
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-sky-100" id="contact-faqs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* FAQs Overview */}
        <div id="faqs" className="mb-20">
          {/* FAQ Headline */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block">
              Got Questions?
            </span>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mt-3">
              Frequently Asked Dental Questions
            </h2>
            <p className="text-slate-500 font-medium text-sm mt-1.5 max-w-md mx-auto">
              Get rapid explanations regarding appointments, root canals, therapies, and timings.
            </p>
          </div>

          {/* Interactive Accordion columns */}
          <div className="max-w-3xl mx-auto space-y-4" id="faq-accordions-group">
            {faqData.map((faq) => {
              const isOpen = activeFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-100 bg-[#f9fafb]/50 overflow-hidden hover:border-sky-100 transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-sm sm:text-base text-slate-900 focus:outline-none cursor-pointer"
                    id={`faq-btn-${faq.id}`}
                  >
                    <span className="flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-sky-500 shrink-0 mt-0.5" />
                      {faq.question}
                    </span>
                    <span className="ml-3 shrink-0 rounded-full p-1 bg-white hover:bg-slate-50 border border-slate-100">
                      {isOpen ? <Minus className="h-4.5 w-4.5 text-sky-500" /> : <Plus className="h-4.5 w-4.5 text-sky-500" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed pl-13 border-t border-slate-50 pt-2 bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Info Grid & Map split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact">
          
          {/* Info Cards Side (Left column) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="contact-info-block">
            <div>
              <span className="text-[11px] font-bold tracking-widest text-sky-500 uppercase px-2.5 py-1 bg-sky-50 rounded-full border border-sky-100 inline-block">
                Visit Us
              </span>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 mt-3">
                SKY DENTAL CLINIC
              </h2>
              <p className="text-sm text-sky-600 font-semibold tracking-wide mt-1 uppercase">
                Under Dr. Syed Mukaram Ali
              </p>
              <p className="text-slate-500 text-xs sm:text-sm mt-3 leading-relaxed">
                Our staff is ready to organize your dental requirements. Feel free to contact us via direct telephone line or book instantly through WhatsApp.
              </p>
            </div>

            {/* Cards for Address & Phone */}
            <div className="space-y-4" id="contact-cards-group">
              {contactCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className="flex flex-col sm:flex-row gap-4 p-5 rounded-2xl bg-[#fafdfc]/30 border border-slate-100">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-extrabold text-slate-900 leading-none">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                        {card.text}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {card.subText}
                      </p>
                      <a
                        href={card.action.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-sky-500 hover:text-sky-600 transition-colors mt-3 inline-block"
                      >
                        {card.action.label} →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Timings summary */}
            <div className="p-4 rounded-xl bg-sky-50/50 border border-sky-100 flex items-center gap-3">
              <Clock className="h-5 w-5 text-sky-600 shrink-0" />
              <div>
                <h5 className="text-[11px] font-bold text-slate-800 leading-none">Clinic Timings</h5>
                <p className="text-[10px] text-slate-600 mt-1">{clinicInfo.timings}</p>
              </div>
            </div>
          </div>

          {/* Map Side (Right column embed) */}
          <div className="lg:col-span-7 flex flex-col" id="google-maps-embed-col">
            <div className="flex-1 w-full min-h-[350px] rounded-3xl overflow-hidden border border-slate-150 shadow-sm relative p-1.5 bg-slate-50">
              {/* Google Map iframe */}
              <iframe
                title="SKY DENTAL CLINIC Location Map"
                src={clinicInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '1.25rem' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="maps-iframe"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
