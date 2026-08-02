/**
 * ============================================================
 * CLIENT DATA — Edit this file to personalize the entire website.
 * Every text, stat, testimonial, and link on the site reads
 * from this single object.  Nothing is hardcoded elsewhere.
 * ============================================================
 */

const clinicData = {
  /* ── Identity ─────────────────────────────────────────── */
  clinicName: "Sunrise Multispeciality Clinic",
  tagline: "Your Health, Our Priority",

  /* ── Doctor ───────────────────────────────────────────── */
  doctorName: "Dr. Rahul Sharma",
  qualification: "MBBS, MD (Internal Medicine)",
  speciality: "General Physician & Diabetologist",
  experience: "15+ Years of Clinical Excellence",

  /* ── Contact ──────────────────────────────────────────── */
  phone: "+91 9555",
  whatsapp: "+91 9876543210",
  email: "contact@sunriseclinic.com",
  website: "www.sunriseclinic.com",
  address: "12, Hazratganj, Lucknow, Uttar Pradesh — 226001",

  /* ── Practice ────────────────────────────────────────── */
  consultationFee: "₹500",
  timings: "Mon – Sat  ·  9:00 AM – 8:00 PM",
  emergencyAvailable: true,
  googleMapsLink: "https://maps.google.com/?q=Hazratganj+Lucknow",
  appointmentLink: "#appointment",

  /* ── Images (placeholders from Unsplash) ──────────────── */
  heroImage:
    "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80",
  aboutImage:
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
  clinicLogo: null, // set to "images/logo.png" when you have one

  /* ── About ────────────────────────────────────────────── */
  about:
    "Dr. Rahul Sharma is a compassionate and highly experienced general physician with over 15 years of clinical practice. He believes in treating the patient, not just the disease — combining evidence-based medicine with genuine human connection. After completing his MD from King George’s Medical University, he has served thousands of families across Lucknow, earning a reputation for accurate diagnosis, honest advice, and affordable care.",
  mission:
    "To make world-class healthcare accessible and affordable for every family in our community.",
  values: ["Integrity", "Compassion", "Excellence", "Innovation"],
  achievements: [
    "Awarded Best General Physician — Lucknow Healthcare Awards 2023",
    "10,000+ successful treatments",
    "Published 8 research papers in peer-reviewed journals",
    "Regular health camp organiser in rural UP",
  ],

  /* ── Services ─────────────────────────────────────────── */
  services: [
    {
      name: "General Consultation",
      icon: "🩺",
      description:
        "Comprehensive health assessments with thorough physical examination and personalised treatment plans.",
    },
    {
      name: "Health Checkup",
      icon: "🫀",
      description:
        "Full-body preventive health packages including blood work, cardiac screening, and lifestyle counselling.",
    },
    {
      name: "Diabetes Management",
      icon: "💉",
      description:
        "End-to-end diabetes care — blood sugar monitoring, diet planning, medication management, and complication screening.",
    },
    {
      name: "Blood Pressure Treatment",
      icon: "❤️",
      description:
        "Hypertension diagnosis and long-term management to reduce cardiovascular risk and improve quality of life.",
    },
    {
      name: "Vaccination",
      icon: "💊",
      description:
        "Adult and child immunisation — flu shots, travel vaccines, and routine childhood vaccines in a safe environment.",
    },
    {
      name: "Online Consultation",
      icon: "📱",
      description:
        "Video and phone consultations for follow-ups, minor ailments, and patients who cannot visit in person.",
    },
  ],

  /* ── Why Choose Us ────────────────────────────────────── */
  features: [
    {
      title: "Emergency Care",
      icon: "🚑",
      description: "24×7 emergency response with ambulance coordination and priority triage.",
    },
    {
      title: "Experienced Doctor",
      icon: "👨‍⚕️",
      description: "15+ years of clinical experience across multi-speciality and tertiary-care hospitals.",
    },
    {
      title: "Modern Equipment",
      icon: "🏥",
      description: "State-of-the-art diagnostic tools, digital records, and sterile procedure rooms.",
    },
    {
      title: "Affordable Care",
      icon: "💰",
      description: "Transparent pricing with no hidden charges. Quality healthcare that fits your budget.",
    },
    {
      title: "Online Consultation",
      icon: "💻",
      description: "Secure video consultations from the comfort of your home. Prescriptions delivered digitally.",
    },
    {
      title: "Friendly Staff",
      icon: "🤝",
      description: "Warm, welcoming team that treats every patient like family — from reception to recovery.",
    },
  ],

  /* ── Stats (animated counters on trust bar) ──────────── */
  stats: {
    patients: "10,000+",
    experience: "15",
    rating: "4.9",
    awards: "12",
  },

  /* ── Gallery ──────────────────────────────────────────── */
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
      alt: "Modern clinic reception area",
    },
    {
      src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
      alt: "Consultation room with advanced equipment",
    },
    {
      src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
      alt: "Waiting lounge with comfortable seating",
    },
    {
      src: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80",
      alt: "Medical team in discussion",
    },
    {
      src: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=600&q=80",
      alt: "Clean and sterile procedure room",
    },
    {
      src: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80",
      alt: "Doctor consulting with patient",
    },
  ],

  /* ── Testimonials ────────────────────────────────────── */
  testimonials: [
    {
      name: "Anjali Verma",
      photo:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      review:
        "Dr. Sharma is the most caring doctor I have ever met. He listened patiently to every concern and explained the treatment in simple terms. Highly recommended!",
      rating: 5,
    },
    {
      name: "Rajesh Kumar",
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      review:
        "I have been visiting this clinic for the past 5 years. The staff is friendly, the clinic is spotless, and Dr. Sharma's diagnosis is always spot-on.",
      rating: 5,
    },
    {
      name: "Priya Singh",
      photo:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      review:
        "The online consultation service saved me during the lockdown. Quick, professional, and the prescription was sent to my phone within minutes.",
      rating: 5,
    },
    {
      name: "Amit Gupta",
      photo:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      review:
        "Affordable fees and world-class treatment. My diabetes is now under control thanks to Dr. Sharma's personalised diet and medication plan.",
      rating: 4,
    },
    {
      name: "Sunita Devi",
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
      review:
        "The best clinic in Lucknow! Clean, modern, and the doctor genuinely cares about his patients. My whole family comes here now.",
      rating: 5,
    },
  ],

  /* ── Social Links ─────────────────────────────────────── */
  social: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    youtube: "#",
  },

  /* ── Footer ───────────────────────────────────────────── */
  footer: {
    copyright: "© 2026 Sunrise Multispeciality Clinic. All rights reserved.",
    quickLinks: ["Home", "About", "Services", "Testimonials", "Contact"],
  },
};

// Prevent accidental reassignment
Object.freeze(clinicData);
