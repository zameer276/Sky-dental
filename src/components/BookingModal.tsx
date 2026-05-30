/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Clipboard, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { clinicInfo, servicesData } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedServiceId = '' }: BookingModalProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Update selected service if prop changes
  React.useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim() || !preferredDate || !preferredTime) {
      return;
    }

    // Generate random booking reference
    const ref = `SKY-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(ref);
    setIsSubmitted(true);

    // Save to local storage for persistent list of bookings on this device
    const newBooking = {
      ref,
      patientName,
      phone,
      service: servicesData.find(s => s.id === serviceId)?.title || "General Consultation",
      date: preferredDate,
      time: preferredTime,
      symptoms,
      createdAt: new Date().toISOString()
    };
    
    try {
      const existing = localStorage.getItem('sky_dental_bookings');
      const bookings = existing ? JSON.parse(existing) : [];
      bookings.push(newBooking);
      localStorage.setItem('sky_dental_bookings', JSON.stringify(bookings));
    } catch (err) {
      console.error("Local storage error:", err);
    }
  };

  const handleWhatsAppRedirect = () => {
    const selectedService = servicesData.find(s => s.id === serviceId)?.title || "General Consultation";
    const textMessage = `Hello Dr. Syed Mukaram Ali (SKY DENTAL CLINIC), I would like to book a dental appointment. Here are my details:

• Booking Ref: ${bookingRef}
• Patient Name: ${patientName}
• Phone Number: ${phone}
• Dental Treatment Needed: ${selectedService}
• Preferred Date: ${preferredDate}
• Preferred Time: ${preferredTime}
${symptoms ? `• Symptoms/Message: ${symptoms}` : ''}

Please confirm my appointment slot. Thank you!`;

    const encodedText = encodeURIComponent(textMessage);
    window.open(`https://wa.me/917013990490?text=${encodedText}`, '_blank');
  };

  const handleReset = () => {
    setPatientName('');
    setPhone('');
    setServiceId('');
    setPreferredDate('');
    setPreferredTime('');
    setSymptoms('');
    setIsSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          id="booking-modal-overlay"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          id="booking-modal-content"
        >
          {/* Header Theme Line */}
          <div className="h-2 bg-gradient-to-r from-sky-400 to-sky-600" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            aria-label="Close modal"
            id="close-modal-btn"
          >
            <X className="h-5 w-5" />
          </button>

          {!isSubmitted ? (
            <div className="p-6 md:p-8" id="booking-form-wrapper">
              <div className="mb-6">
                <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-600 uppercase tracking-widest mb-2">
                  Easy Booking
                </span>
                <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                  Schedule Your Inspection
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Claim your time slot. No payment needed online.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Patient Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g., Syed Imran"
                      className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none transition-colors"
                      id="input-patient-name"
                    />
                  </div>
                </div>

                {/* Telephone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +91 70139 90490"
                      className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none transition-colors"
                      id="input-phone"
                    />
                  </div>
                </div>

                {/* Medical Service */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Treatment Needed / Consultation Type
                  </label>
                  <div className="relative">
                    <Clipboard className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-[#0ea5e9]/20 focus:outline-none transition-colors bg-white appearance-none"
                      id="select-service"
                    >
                      <option value="">General Consultation Checkup</option>
                      {servicesData.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                      Preferred Date <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-2 text-xs text-slate-900 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none transition-colors bg-white"
                        id="input-date"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                      Preferred Time Slot <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                      <select
                        required
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-2 text-xs text-slate-900 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none transition-colors bg-white"
                        id="select-time"
                      >
                        <option value="">Choose Slot</option>
                        <option value="10:30 AM - 12:00 PM">Morning (10:30 AM - 12:00 PM)</option>
                        <option value="12:00 PM - 02:00 PM">Midday (12:00 PM - 02:00 PM)</option>
                        <option value="04:00 PM - 06:00 PM">Evening (04:00 PM - 06:00 PM)</option>
                        <option value="06:00 PM - 08:30 PM">Late Evening (06:00 PM - 08:30 PM)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Symptoms or Dental Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe any tooth pain, structural breakage, or goals..."
                    className="w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none transition-colors"
                    id="input-symptoms"
                  />
                </div>

                {/* Consent Badge */}
                <div className="bg-sky-50/50 rounded-lg p-3 text-[11px] text-slate-500 border border-sky-100 flex items-start gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-sky-500 shrink-0 mt-0.5" />
                  <p>
                    <strong>No waiting room delays:</strong> High-priority scheduling directly secures your consultation with Dr. Syed Mukaram Ali at Old Malakpet.
                  </p>
                </div>

                {/* CTAs */}
                <button
                  type="submit"
                  className="w-full mt-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 hover:from-sky-600 hover:to-sky-700 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  id="submit-appointment-btn"
                >
                  <Calendar className="h-4.5 w-4.5" />
                  Request Booking Instantly
                </button>
              </form>
            </div>
          ) : (
            <div className="p-8 text-center" id="booking-success-state">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6"
              >
                <CheckCircle2 className="h-10 w-10" />
              </motion.div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Appointment Requested!
              </h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto mb-6">
                Thank you, <strong>{patientName}</strong>. Your appointment request has been recorded locally with reference <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold text-sky-600">{bookingRef}</code>.
              </p>

              {/* Instant Conversion Card */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mb-6 text-left">
                <span className="inline-block text-[10px] font-bold tracking-widest text-emerald-600 uppercase mb-1">
                  ⚡ HIGHEST CONVERSION
                </span>
                <h4 className="text-sm font-bold text-slate-800 mb-1">
                  Confirm Immediately on WhatsApp
                </h4>
                <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                  Avoid waiting! Click below to send this scheduled slot directly to our clinic staff on WhatsApp. We typically confirm in 5 minutes!
                </p>

                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full rounded-xl bg-emerald-500 text-white font-semibold py-3 px-4 text-xs flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors shadow-sm cursor-pointer shadow-emerald-500/10"
                  id="success-whatsapp-btn"
                >
                  <MessageSquare className="h-4 w-4" />
                  Send Confirmed Slot via WhatsApp
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                  id="success-close-btn"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
