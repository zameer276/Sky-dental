/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { Shield, MapPin, Mail, Phone, ExternalLink, MessageSquare } from 'lucide-react';
import { clinicInfo, servicesData } from '../data';
import logoImage from '../assets/images/sky_dental_logo_1780137505914.png';

export default function Footer() {
  const quickNav = [
    { name: "Why Choose Us", href: "#why-us" },
    { name: "Meet the Doctor", href: "#about-doctor" },
    { name: "Clinic Treatments", href: "#services" },
    { name: "Our Process", href: "#process" },
    { name: "Patient Reviews", href: "#testimonials" },
    { name: "FAQs", href: "#faqs" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 md:py-16 border-t border-slate-800" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12" id="footer-main-grid">
          
          {/* Col 1: Brand details (Lg: 4 columns) */}
          <div className="lg:col-span-4" id="footer-logo-block">
            <div className="flex items-center gap-3.5 mb-4" id="footer-branding">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl overflow-hidden bg-white shadow-md border border-slate-800 shrink-0">
                <img
                  src={logoImage}
                  alt="Sky Dental Clinic Logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-base font-extrabold tracking-tight text-white leading-none">
                  SKY DENTAL
                </span>
                <span className="text-[9px] font-bold tracking-widest text-sky-400 uppercase leading-none mt-1">
                  CLINIC
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-6">
              SKY DENTAL CLINIC delivers top-tier professional dental care under Dr. Syed Mukaram Ali using modern medical equipment in Hyderabad, Old Malakpet. Committed to pain-free dental welfare.
            </p>

            {/* Google reviews highlight badges */}
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-800 border border-slate-700/50 p-3 text-xs text-slate-300">
              <span className="text-amber-400 text-sm font-bold">★★★★★</span>
              <span className="font-semibold text-[11px]">4.9/5 Google Business Score</span>
            </div>
          </div>

          {/* Col 2: High Level Links Quick nav (Lg: 2 columns) */}
          <div className="lg:col-span-2" id="footer-quick-links-block">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Quick Links</h4>
            <ul className="space-y-3 text-xs" id="footer-nav-list">
              {quickNav.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} className="hover:text-sky-400 transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services categories (Lg: 3 columns) */}
          <div className="lg:col-span-3" id="footer-services-block">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Featured Treatments</h4>
            <ul className="space-y-3 text-xs" id="footer-services-list">
              {servicesData.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <a href="#services" className="hover:text-sky-400 transition-colors">
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Address/Contact row info (Lg: 3 columns) */}
          <div className="lg:col-span-3" id="footer-contact-block">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Clinic Location</h4>
            <ul className="space-y-4 text-xs" id="footer-contact-list">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="leading-relaxed font-medium">H.No: 16-9-457, Old Malakpet, Old Water Tank Road, Near Masjid Abu Bakr, Hyderabad, TS, 500036</p>
                  <a
                    href={clinicInfo.googleMapsAddressUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-0.5 mt-1"
                  >
                    Google Location Link <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-sky-400 shrink-0" />
                <a href={`tel:${clinicInfo.phoneNumber}`} className="hover:text-white leading-none">
                  +91 70139 90490
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 text-emerald-450 shrink-0" />
                <a href={clinicInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 leading-none font-bold">
                  Book via WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal divider footer */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500" id="footer-copyright-row">
          <div>
            <p>© {new Date().getFullYear()} SKY DENTAL CLINIC. All rights reserved.</p>
            <p className="mt-1">Clinician Registration: Dr. Syed Mukaram Ali (B.D.S)</p>
          </div>
          
          <div className="flex gap-6">
            <span className="hover:text-slate-400">Best Dentist in Malakpet</span>
            <span className="hover:text-slate-400">Dental Clinic Hyderabad</span>
            <span className="hover:text-slate-400">Root Canal Care India</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
