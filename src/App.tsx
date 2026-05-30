/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import AboutDoctor from './components/AboutDoctor';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import WhatsAppCTA from './components/WhatsAppCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StickyControls from './components/StickyControls';
import BookingModal from './components/BookingModal';
import { ShieldCheck, MessageSquare, Flame } from 'lucide-react';
import { clinicInfo } from './data';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState('');

  const handleOpenBooking = (serviceId?: string) => {
    setPreselectedServiceId(serviceId || '');
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPreselectedServiceId('');
  };

  return (
    <div className="relative min-h-screen bg-slate-50/20 text-slate-800 antialiased font-sans selection:bg-sky-500/20 selection:text-sky-900" id="sky-dental-app-root">
      
      {/* Dynamic Conversion Announcement ticker */}
      <div className="bg-gradient-to-r from-sky-500 to-sky-600 text-white text-xs py-2 px-4 shadow-xs" id="app-announcement-bar">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row justify-between items-center text-center gap-1.5 font-semibold">
          <p className="flex items-center gap-1.5">
            <Flame className="h-4 w-4 animate-pulse fill-white/10" />
            Special June Smile Camp: Get expert visual diagnosis & consultation from Dr. Syed Mukaram Ali!
          </p>
          <a
            href={clinicInfo.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sky-100 flex items-center gap-1"
          >
            Claim priority slot on WhatsApp →
          </a>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      {/* Main content body */}
      <main id="app-main-content">
        
        {/* Hero Section Banner */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* Why Choose Us Features */}
        <Features />

        {/* Meet Dr. Syed Mukaram Ali */}
        <AboutDoctor onOpenBooking={() => handleOpenBooking()} />

        {/* Interactive Treatment Portfolio */}
        <Services onOpenBooking={(id) => handleOpenBooking(id)} />

        {/* Simple Workflow Treatment Process */}
        <Process />

        {/* Patient Reviews Testimonials */}
        <Testimonials />

        {/* Dual Conversion Middle Panel (WhatsApp primary banner) */}
        <WhatsAppCTA />

        {/* Contact info, Map frame and FAQs */}
        <ContactSection />

      </main>

      {/* Footer layout */}
      <Footer />

      {/* Stick-controls: Floating Call/WhatsApp and Exit-intent dialog overlays */}
      <StickyControls onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive scheduling Form Sheet */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preselectedServiceId={preselectedServiceId}
      />

    </div>
  );
}
