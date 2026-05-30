/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WhyChooseUsItem, ServiceItem, TestimonialItem, TreatmentStep, FAQItem } from './types';

export const clinicInfo = {
  name: "SKY DENTAL CLINIC",
  doctorName: "Dr. Syed Mukaram Ali",
  doctorSuffix: "B.D.S",
  address: "H.No: 16-9-457, Old Malakpet, Old Water Tank Rd, Near Masjid Abu Bakr, Malakpet, Hyderabad, Telangana 500036",
  googleMapsAddressUrl: "https://maps.google.com/?q=H.No:+16-9-457,+Old+Malakpet,+Old+Water+Tank+Rd,+Near+Masjid+Abu+Bakr,+Malakpet,+Hyderabad,+Telangana+500036",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.2127230485605!2d78.49572!3d17.37129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb997f8c09a80b%3A0xe54e2fe7e6eedbd5!2sSKY%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1717013990000!5m2!1sen!2sin",
  whatsappNumber: "+91 70139 90490",
  whatsappLink: "https://wa.me/917013990490",
  phoneNumber: "+917013990490",
  timings: "Monday - Saturday: 10:00 AM - 9:00 PM (Sunday Closed/Appointments Only)",
  emergencyPhone: "+91 70139 90490"
};

export const whyChooseUsData: WhyChooseUsItem[] = [
  {
    id: "exp_dentist",
    title: "Experienced Dentist",
    description: "Dr. Syed Mukaram Ali brings extensive expertise in cosmetic, restorative, and surgical dental sciences with stellar patient success.",
    icon: "Award"
  },
  {
    id: "adv_equip",
    title: "Advanced Equipment",
    description: "State-of-the-art diagnostic imaging, pain-reduction dental motors, and clean light-cure bonding for ultra-precise work.",
    icon: "Stethoscope"
  },
  {
    id: "aff_treatment",
    title: "Affordable Treatment",
    description: "High-grade dental care designed for every budget, featuring upfront estimates, zero sneaky fees, and treatment flexibility.",
    icon: "Heart"
  },
  {
    id: "pain_free",
    title: "Pain-Free Procedures",
    description: "We employ modern gentle numbing techniques and stress-free care protocols to make root canals and extractions entirely painless.",
    icon: "Activity"
  },
  {
    id: "hyg_env",
    title: "Hygienic Environment",
    description: "Strict multi-cycle autoclave sterilization, disposable patient kits, and fresh clinic sanitization before every visit.",
    icon: "ShieldCheck"
  },
  {
    id: "pers_care",
    title: "Personalized Care",
    description: "No rushed assembly line! We allocate deep diagnostic time to explain your custom treatment plan thoroughly.",
    icon: "Sparkles"
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "dental_checkups",
    title: "Dental Checkups",
    description: "Comprehensive oral exam with micro-camera diagnostics, cavity detection, and gum health scoring.",
    longDescription: "Our thorough dental examination screens for cavities, calculus, periodontal gum recession, and oral mucosal health. We map out a customized proactive report so you know exactly how to protect your smile.",
    iconName: "Clipboard"
  },
  {
    id: "teeth_cleaning",
    title: "Teeth Cleaning",
    description: "Professional scaling and jet-polishing to remove stubborn nicotine, tea stains, tartar, and resolve bad breath.",
    longDescription: "Using high-frequency ultrasonic dental scalers, we safely clean hard plaque (calculus) and bio-film that normal toothbrushes can't touch, finished with an enamel polishing paste for a smooth, shining feel.",
    iconName: "Sparkles"
  },
  {
    id: "root_canal",
    title: "Root Canal Treatment",
    description: "Micro-endodontic, painless single-sitting therapy to save severely decayed, infected, or aching teeth.",
    longDescription: "No need to fear! Dr. Syed Mukaram Ali specializes in pain-free root canal treatment under precision rotary handpieces, disinfecting infected nerve canals completely and sealing them securely.",
    iconName: "HeartPulse"
  },
  {
    id: "braces_aligners",
    title: "Braces & Aligners",
    description: "Custom metallic brackets, cosmetic ceramic braces, or comfortable invisible aligners for perfect dental alignment.",
    longDescription: "Orthodontic smile alignment correct overbites, underbites, crowding, and gaps. We provide modern self-ligating braces and crystal-clear invisible aligners that let you smile confidently during treatment.",
    iconName: "Grid"
  },
  {
    id: "dental_fillings",
    title: "Dental Fillings",
    description: "Enamel-colored, UV light-cured composite resin fillings that blend invisibly to restore decayed teeth.",
    longDescription: "We use top-tier composite resins matching your teeth's natural opacity. Durable, lead-free restorations that reinforce tooth structure and prevent further bacterial decay.",
    iconName: "Layers"
  },
  {
    id: "teeth_whitening",
    title: "Teeth Whitening",
    description: "Advanced oxygen-bleach whitening that lifts stains and brightens enamel up to 8 shades in a single hour.",
    longDescription: "Get immediate dazzling results! Our laser-assisted clinic teeth whitening safely dissolves deep chromogenic stains caused by coffee, turmeric, or age, under direct gum protection.",
    iconName: "Smile"
  },
  {
    id: "dental_crowns",
    title: "Dental Crowns",
    description: "Ultra-durable, premium ceramic, CAD-CAM Zirconia, or porcelain crowns to protect weak or post-RCT teeth.",
    longDescription: "A crown or cap restores full structural chewing strength. We provide premium computer-designed Zirconia crowns with lifetime manufacturer warranties for unmatched durability and aesthetics.",
    iconName: "Crown"
  },
  {
    id: "tooth_extraction",
    title: "Tooth Extraction",
    description: "Gentle non-traumatic dental extractions, including complex wisdom tooth surgical impactions.",
    longDescription: "When a tooth is non-restorability decayed or a wisdom tooth is impacted, we conduct rapid surgical or non-surgical extractions under specialized local numbing with zero discomfort during recovery.",
    iconName: "Scissors"
  },
  {
    id: "dentures",
    title: "Dentures",
    description: "Lightweight partial or complete dentures, including premium high-comfort flexible options.",
    longDescription: "Replace missing teeth to regain your chewing power and clear speech. We craft premium removable BPS dentures and flexible materials that sit incredibly comfortably without shifting.",
    iconName: "Briefcase"
  },
  {
    id: "emergency_care",
    title: "Emergency Dental Care",
    description: "Immediate relief for acute oral pain, knocked-out teeth, jaw trauma, or dental abscess swelling.",
    longDescription: "Dental emergencies like fractures, severe throbbing infection, or bleeding don't wait. We fit emergency triages into our daily schedule to deliver instant pain relief and preserve your teeth.",
    iconName: "AlertCircle"
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test_1",
    name: "Zeeshan Ahmed",
    review: "I had a severe toothache and was incredibly scared of root canal therapy. Dr. Syed Mukaram Ali explained everything with high professionalism and completed the treatment completely painlessly in one sitting. Sky Dental is easily the best dental clinic in Malakpet!",
    patientType: "Root Canal Treatment",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/patient1/100/100"
  },
  {
    id: "test_2",
    name: "Fatima Begum",
    review: "Brought my teenage daughter here for mouth alignment aligners. The advice we received was excellent, prices are highly reasonable, and the staff is incredibly gentle and hygienic. Extremely satisfied with Dr. Ali's caring approach.",
    patientType: "Invisible Aligners",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/patient2/100/100"
  },
  {
    id: "test_3",
    name: "Mohammad Imran",
    review: "Got my teeth scaled and teeth whitening done today. The stain removal results are outstanding - my teeth look several shades whiter instantly. No post-treatment sensitivity at all. Sky Dental Clinic is equipped with awesome modern tools.",
    patientType: "Teeth Whitening & Scaling",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/patient3/100/100"
  },
  {
    id: "test_4",
    name: "Dr. Aisha Naaz",
    review: "As a fellow healthcare professional, state-of-the-art hygiene and sterilization are my primary mandates. Dr. Syed Mukaram Ali maintains stellar clinic cleanliness and autoclave protocols. Took my mother here for premium CAD-CAM Zirconia Crowns - outstanding fit!",
    patientType: "Zirconia Crowns",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/patient4/100/100"
  },
  {
    id: "test_5",
    name: "Rahul K.",
    review: "Super affordable dental fillings and extraction clinic. Dr. Syed is very professional, doesn't suggest unnecessary tests or treatments, and tells the cost upfront. Truly five-star patient-first care near Old Water Tank Rd.",
    patientType: "Composite Dental Fillings",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/patient5/100/100"
  }
];

export const treatmentProcess: TreatmentStep[] = [
  {
    stepNumber: 1,
    title: "Book Appointment",
    description: "Fill our digital consultation form or click to instantly WhatsApp Dr. Syed's scheduler to claim your preferred clinic slot."
  },
  {
    stepNumber: 2,
    title: "Dental Examination",
    description: "Meet Dr. Syed Mukaram Ali for a visual oral inspection, high-resolution dental imaging, and detailed clinical evaluation."
  },
  {
    stepNumber: 3,
    title: "Treatment Plan",
    description: "We design a transparent treatment schedule detailing procedure timelines, material quality options, and precise price pricing structures."
  },
  {
    stepNumber: 4,
    title: "Healthy Smile",
    description: "Undergo gentle, modern pain-free care followed by direct clinical advice, leaving Sky Dental with a confident, brilliant new smile!"
  }
];

export const faqData: FAQItem[] = [
  {
    id: "faq_1",
    question: "What are your clinic timings?",
    answer: "Sky Dental Clinic is open Monday to Saturday from 10:00 AM to 9:00 PM. We are closed on Sundays, except for advanced/booked emergency dental triages."
  },
  {
    id: "faq_2",
    question: "How do I book an appointment?",
    answer: "You can book easily in two ways: 1) Fill the interactive booking form on this website to receive a call back, or 2) Click any 'WhatsApp Now' button to directly chat with our clinic booking assistant on +91 70139 90490."
  },
  {
    id: "faq_3",
    question: "Do you provide emergency dental treatment?",
    answer: "Yes, we prioritize extreme toothaches, broken teeth, continuous socket bleeding, or facial swellings. Call us directly on +91 70139 90490 to arrange immediate triage relief."
  },
  {
    id: "faq_4",
    question: "Is root canal treatment painful?",
    answer: "Not at all! With modern computerized local anesthetics and high-speed rotary handpieces, root canal therapy feels very similar to a standard composite filling. Dr. Syed Mukaram Ali specializes in pain-free protocols."
  },
  {
    id: "faq_5",
    question: "What payment methods are accepted?",
    answer: "We accept all major payment systems, including UPI (GPay, PhonePe, Paytm), cash, debit/credit cards, and quick scanner QR methods right at the clinic counter."
  }
];
