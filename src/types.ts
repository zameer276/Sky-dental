/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Will match with a rendering helper
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  iconName: string;
  duration?: string;
  priceEstimate?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  review: string;
  patientType: string; // e.g., "Root Canal Patient", "Teeth Whitening"
  rating: number;
  imageUrl: string;
}

export interface TreatmentStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface AppointmentBooking {
  patientName: string;
  phone: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  symptoms: string;
}
