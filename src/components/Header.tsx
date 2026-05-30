/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Phone, MessageSquare, Shield } from 'lucide-react';
import { clinicInfo } from '../data';
import logoImage from '../assets/images/sky_dental_logo_1780137505914.png';

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Why Us', href: '#why-us' },
    { name: 'Dr. Syed', href: '#about-doctor' },
    { name: 'Dental Services', href: '#services' },
    { name: 'Treatment Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sky-100 bg-white/90 backdrop-blur-md" id="app-header">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3.5 group" id="header-logo-container">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl overflow-hidden bg-white shadow-md border border-sky-100 group-hover:scale-105 transition-transform shrink-0">
              <img
                src={logoImage}
                alt="Sky Dental Clinic Logo"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                SKY DENTAL
              </span>
              <span className="text-[10px] font-bold tracking-widest text-sky-500 uppercase leading-none mt-1">
                CLINIC
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7" id="desktop-navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-sky-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Direct CTA Buttons */}
          <div className="hidden md:flex items-center gap-3" id="desktop-header-ctas">
            <a
              href={`tel:${clinicInfo.phoneNumber}`}
              className="flex items-center gap-1.5 rounded-lg border border-sky-100 bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-600 hover:bg-sky-100 transition-all cursor-pointer"
              id="header-call-btn"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Class: +91 70139 90490
            </a>
            
            <button
              onClick={onOpenBooking}
              className="rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 px-5  py-2.5 text-xs font-semibold text-white shadow-sm shadow-sky-500/10 hover:shadow-md hover:from-sky-600 hover:to-sky-700 transition-all cursor-pointer"
              id="header-booking-btn"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Action */}
          <div className="flex lg:hidden items-center gap-2" id="mobile-menu-action-wrapper">
            <a
              href={`tel:${clinicInfo.phoneNumber}`}
              className="p-2 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-100 transition-colors"
              aria-label="Call Clinic"
              id="mobile-header-call-icon"
            >
              <Phone className="h-4 w-4" />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 transition-colors"
              aria-label="Toggle Menu"
              id="mobile-hamburger-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="border-b border-sky-100 bg-white px-4 pt-2 pb-6 md:px-6 lg:hidden" id="mobile-navigation-drawer">
          <nav className="flex flex-col gap-4 mb-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-sky-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full rounded-xl bg-sky-500 py-3 text-center text-xs font-semibold text-white cursor-pointer hover:bg-sky-600 transition-colors"
              id="mobile-drawer-booking-btn"
            >
              Book Appointment
            </button>
            <a
              href={clinicInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl bg-emerald-500 py-3 text-center text-xs font-semibold text-white flex items-center justify-center gap-1.5 hover:bg-emerald-600 transition-colors"
              id="mobile-drawer-whatsapp-btn"
            >
              <MessageSquare className="h-4 w-4" />
              WhatsApp Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
