import type { ServiceCategory } from '../data/hospitalData';
import type { AppointmentValidationError, ResponseTier } from '../utils/appointmentUtils';

export type Language = 'en' | 'te';

export interface LocalizedStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface LocalizedQualification {
  icon: string;
  title: string;
}

export interface LocalizedService {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ServiceCategory, 'all'>;
  bookingValue: string;
}

export interface LocalizedWhyChoose {
  icon: string;
  title: string;
  description: string;
  tone: 'primary' | 'secondary';
}

export interface LocalizedJourneyStep {
  step: number;
  title: string;
  description: string;
  tone: 'primary' | 'secondary';
}

export interface LocalizedFacility {
  id: string;
  title: string;
  subtitle: string;
  alt: string;
  icon: string;
}

export interface LocalizedTestimonial {
  initials: string;
  name: string;
  location: string;
  procedure: string;
  quote: string;
}

export interface LocalizedFaq {
  id: string;
  question: string;
  answerLines: string[];
  timings?: { label: string; value: string }[];
}

export interface HospitalTranslations {
  meta: {
    title: string;
  };
  header: {
    brandShort: string;
    brandFull: string;
    homeAria: string;
    callTitle: string;
    bookShort: string;
    bookFull: string;
    primaryNavAria: string;
    mobileNavAria: string;
    languageSwitcherAria: string;
    nav: {
      overview: string;
      specialities: string;
      doctors: string;
      facilities: string;
      contact: string;
    };
  };
  hero: {
    servingDaily: string;
    casualtyCare: string;
    titlePrimary: string;
    titleSecondary: string;
    tagline: string;
    description: string;
    highlights: [string, string, string];
    bookAppointment: string;
    callNow: string;
    campusBadge: string;
    open247: string;
    buildingAlt: string;
  };
  about: {
    kicker: string;
    heading: string;
    paragraph1Start: string;
    regionsHighlight: string;
    paragraph1End: string;
    paragraph2: string;
    stats: LocalizedStat[];
  };
  doctor: {
    kicker: string;
    name: string;
    role: string;
    portraitAlt: string;
    aiimsBadge: string;
    expBadge: string;
    quote: string;
    qualificationsTitle: string;
    qualifications: LocalizedQualification[];
  };
  services: {
    kicker: string;
    heading: string;
    helper: string;
    filterAria: string;
    tabs: Record<ServiceCategory, string>;
    bookForServicePrefix: string;
    items: LocalizedService[];
  };
  whyChoose: {
    kicker: string;
    heading: string;
    items: LocalizedWhyChoose[];
  };
  journey: {
    kicker: string;
    heading: string;
    steps: LocalizedJourneyStep[];
  };
  facilities: {
    kicker: string;
    heading: string;
    helper: string;
    inspectPrefix: string;
    closePreviewAria: string;
    prevAria: string;
    nextAria: string;
    items: LocalizedFacility[];
  };
  testimonials: {
    kicker: string;
    heading: string;
    starsAria: string;
    items: LocalizedTestimonial[];
  };
  faqs: {
    kicker: string;
    heading: string;
    items: LocalizedFaq[];
  };
  appointment: {
    kicker: string;
    heading: string;
    subtitle: string;
    labels: {
      name: string;
      phone: string;
      date: string;
      specialty: string;
      note: string;
    };
    placeholders: {
      name: string;
      phone: string;
      selectSpecialty: string;
      note: string;
    };
    specialties: { value: string; label: string }[];
    submitBtn: string;
    submittingBtn: string;
    privacyNotice: string;
    whatsappDirectBtn: string;
    errors: Record<AppointmentValidationError, string>;
    submitErrors: {
      saveFailed: string;
      quotaExceeded: string;
    };
    success: {
      badge: string;
      modalTitle: string;
      modalSubtitlePrefix: string;
      modalSubtitleMiddle: string;
      modalSubtitleSuffix: string;
      referenceLabel: string;
      copyReference: string;
      copiedReference: string;
      expectedResponseLabel: string;
      expectedResponseByTier: Record<ResponseTier, string>;
      expectedResponseNoteByTier: Record<ResponseTier, string>;
      preferredDateLabel: string;
      specialtyLabel: string;
      bookingFeeLabel: string;
      bookingFeeValue: string;
      submittedAtLabel: string;
      sendWhatsappBtn: string;
      bookAnotherBtn: string;
      doneBtn: string;
      closeModalAria: string;
      viewDetailsBtn: string;
    };
    aside: {
      timingsTitle: string;
      morningLabel: string;
      morningTime: string;
      eveningLabel: string;
      eveningTime: string;
      casualtyLabel: string;
      casualtyValue: string;
      insuranceTitle: string;
      insuranceBody: string;
    };
    whatsappDefaultMessage: string;
    whatsappBookedTemplate: (params: {
      referenceNumber: string;
      name: string;
      phone: string;
      date: string;
      specialtyLabel: string;
    }) => string;
  };
  contact: {
    kicker: string;
    heading: string;
    hospitalName: string;
    address: string;
    landmarks: string[];
    casualtyLabel: string;
    opdLabel: string;
    mapAlt: string;
    mapFallback: string;
    getDirections: string;
    mapUi: {
      regionAria: string;
      openInMaps: string;
      recenterAria: string;
      toggleDetailsAria: string;
      markerTitle: string;
      open247Label: string;
      loadingLabel: string;
      fallbackNotice: string;
    };
    footerDescription: string;
    footerLinks: {
      bookAppointment: string;
      laserSurgery: string;
      laparoscopicCare: string;
      diabeticFoot: string;
      emergency247: string;
      patientFaqs: string;
      staffPortal: string;
    };
    copyrightSuffix: string;
    servingDistricts: string;
  };
  admin: {
    portalTitle: string;
    portalSubtitle: string;
    backToSite: string;
    signOut: string;
    checkingAccess: string;
    signIn: {
      kicker: string;
      heading: string;
      description: string;
      patientNotice: string;
      googleBtn: string;
      signingIn: string;
      popupClosedError: string;
      genericError: string;
    };
    restricted: {
      kicker: string;
      heading: string;
      description: string;
      signedInAs: string;
      switchAccountBtn: string;
    };
    dashboard: {
      kicker: string;
      heading: string;
      privacyBanner: string;
      stats: {
        total: string;
        pending: string;
        confirmed: string;
        completed: string;
        emergencyBadgeSuffix: string;
      };
      filters: {
        all: string;
        pending: string;
        confirmed: string;
        completed: string;
        cancelled: string;
        allConcerns: string;
        searchPlaceholder: string;
      };
      statusLabels: {
        pending: string;
        confirmed: string;
        completed: string;
        cancelled: string;
      };
      emergencyTag: string;
      fields: {
        preferredDate: string;
        concern: string;
        submitted: string;
        callPatient: string;
      };
      actions: {
        confirm: string;
        complete: string;
        cancel: string;
        reopen: string;
        delete: string;
        confirmDelete: string;
        keep: string;
      };
      emptyTitle: string;
      emptyFiltered: string;
      loadingList: string;
      quotaError: string;
      actionError: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, HospitalTranslations> = {
  en: {
    meta: {
      title: 'Sri Siddhi Multi Speciality Hospital | Suryapet',
    },
    header: {
      brandShort: 'Sri Siddhi',
      brandFull: 'Sri Siddhi Multi Speciality Hospital',
      homeAria: 'Sri Siddhi Multi Speciality Hospital Home',
      callTitle: 'Call Hospital 24/7',
      bookShort: 'Book',
      bookFull: 'Book Appointment',
      primaryNavAria: 'Primary Navigation',
      mobileNavAria: 'Mobile Navigation',
      languageSwitcherAria: 'Switch language between English and Telugu',
      nav: {
        overview: 'Overview',
        specialities: 'Specialities',
        doctors: 'Doctors',
        facilities: 'Facilities',
        contact: 'Contact',
      },
    },
    hero: {
      servingDaily: 'Serving Patients Daily',
      casualtyCare: '24/7 Casualty & Trauma Care',
      titlePrimary: 'Sri Siddhi',
      titleSecondary: 'Multi Speciality',
      tagline: 'Advanced Surgical Care, Close to Home',
      description:
        'Pioneering minimal access laparoscopic and laser surgical excellence led by AIIMS-trained surgical specialist in Suryapet.',
      highlights: [
        'Minimal Access Surgery',
        'Laser Treatments',
        'Ex-AIIMS Delhi Surgeon',
      ],
      bookAppointment: 'Book Appointment',
      callNow: 'Call Now',
      campusBadge: 'Suryapet Main Campus · Beside Ravi Sweets',
      open247: 'Open 24/7',
      buildingAlt: 'Sri Siddhi Multi Speciality Hospital Main Building in Suryapet',
    },
    about: {
      kicker: 'Compassionate Modern Healthcare',
      heading: 'World-Class Care, Near Your Family',
      paragraph1Start:
        'Sri Siddhi Multi Speciality Hospital was founded with a devoted clinical vision: to bring quaternary-grade advanced laparoscopic and laser procedures directly to the patients of ',
      regionsHighlight: 'Suryapet, Nalgonda, Khammam, and Kodad',
      paragraph1End: '.',
      paragraph2:
        'Families no longer face stressful, exhausting travel and high emergency overheads journeying to Hyderabad. With world-class German laser equipment, HD laparoscopic imaging, and dedicated round-the-clock emergency support, patients receive state-of-the-art healing right in town.',
      stats: [
        { value: '12+', label: 'Years Experience', sublabel: 'Surgical Excellence' },
        { value: '5,000+', label: 'Surgeries Done', sublabel: 'Minimally Invasive' },
        { value: '15,000+', label: 'Patients Treated', sublabel: 'Rapid Recoveries' },
        { value: '8+', label: 'Clinical Wings', sublabel: 'Specialised Disciplines' },
      ],
    },
    doctor: {
      kicker: 'Leading Surgical Specialist',
      name: 'Dr. Khamampati Krishna Goud',
      role: 'Chief Consultant Laparoscopic & Laser Surgeon',
      portraitAlt: 'Dr. Khamampati Krishna Goud, Chief Consultant Laparoscopic & Laser Surgeon',
      aiimsBadge: 'Ex-Resident, AIIMS New Delhi',
      expBadge: '12+ Yrs Exp',
      quote:
        'Surgical excellence is rooted in precision and empathy. Every keyhole incision and diode laser fiber is calibrated for zero trauma and immediate relief.',
      qualificationsTitle: 'Accreditations & Fellowships',
      qualifications: [
        { icon: 'school', title: 'MBBS, DNB (General & Laparoscopy Laser Surgeon)' },
        { icon: 'verified', title: 'Diploma in Minimal Access Surgery (DMAS)' },
        { icon: 'verified', title: 'Fellowship in Minimal Access Surgery (FMAS)' },
        { icon: 'upload_file', title: 'Fellowship in GI Endoscopy (FGIE)' },
        { icon: 'medication', title: 'Fellowship in Coloproctology (FISCP)' },
        { icon: 'footprint', title: 'Certified Diabetic Foot Care Specialist' },
      ],
    },
    services: {
      kicker: 'Specialised Clinical Wings',
      heading: 'Our Services & Specialties',
      helper: 'Tap any clinical service to view advanced procedure details.',
      filterAria: 'Filter clinical services by category',
      tabs: {
        all: 'All Wings (8)',
        surgical: 'Surgical (5)',
        diagnostics: 'Diagnostics & Foot (2)',
        emergency: '24/7 Trauma (1)',
      },
      bookForServicePrefix: 'Book Consultation for',
      items: [
        {
          id: 'general-surgery',
          icon: 'healing',
          title: 'General Surgery',
          subtitle: 'Emergency & abdominal acute care',
          description:
            'Comprehensive surgical care covering open appendectomies, emergency abdominal trauma, intestinal perforation management, and soft-tissue excision with round-the-clock intensive surgical monitoring.',
          category: 'surgical',
          bookingValue: 'General Surgery',
        },
        {
          id: 'laparoscopic-surgery',
          icon: 'vital_signs',
          title: 'Laparoscopic Surgery',
          subtitle: 'Keyhole 3D pin-point procedures',
          description:
            'State-of-the-art keyhole surgery for gallbladder stones, acute appendicitis, and hiatal defects with millimeter incisions, minimal post-op pain, and typical same-day or 24-hour discharge.',
          category: 'surgical',
          bookingValue: 'Laparoscopic Surgery',
        },
        {
          id: 'laser-proctology',
          icon: 'flare',
          title: 'Laser Surgery (Proctology)',
          subtitle: 'Piles, Fissure, Fistula & Pilonidal Sinus',
          description:
            'Pain-free diode laser photocoagulation. Zero cuts, zero stitching, and negligible bleeding. Patients walk home within hours and resume everyday work in 2 to 3 days.',
          category: 'surgical',
          bookingValue: 'Laser Proctology',
        },
        {
          id: 'gi-endoscopy',
          icon: 'visibility',
          title: 'GI Endoscopy & Colonoscopy',
          subtitle: 'High-definition mucosal diagnostics',
          description:
            'Advanced diagnostic and therapeutic upper GI endoscopy, lower GI colonoscopy, ulcer coagulation, polyp screening, and biopsy performed under comfortable conscious sedation.',
          category: 'diagnostics',
          bookingValue: 'GI Endoscopy',
        },
        {
          id: 'coloproctology',
          icon: 'medication_liquid',
          title: 'Coloproctology',
          subtitle: 'Pelvic floor and complex anorectal care',
          description:
            'Specialized treatment protocols for recurrent fistulas, rectocele, prolapse, and chronic pelvic discomfort using internationally recognized sphincter-sparing techniques.',
          category: 'surgical',
          bookingValue: 'Laser Proctology',
        },
        {
          id: 'diabetic-foot',
          icon: 'do_not_step',
          title: 'Diabetic Foot Care & Salvage',
          subtitle: 'Preventing limb amputations',
          description:
            'Preventative podiatric screening, Vacuum-Assisted Closure (VAC) therapy, peripheral vascular re-evaluation, advanced bio-dressings, and pressure-relieving footwear guidance.',
          category: 'diagnostics',
          bookingValue: 'Diabetic Foot Care',
        },
        {
          id: 'hernia-gallbladder',
          icon: 'grid_view',
          title: 'Hernia & Gallbladder',
          subtitle: 'TAPP, TEP 3D mesh repairs',
          description:
            'Tension-free anatomical 3D laparoscopic mesh placement for inguinal, umbilical, and incisional hernias, along with safe single-incision gallbladder extractions.',
          category: 'surgical',
          bookingValue: 'Laparoscopic Surgery',
        },
        {
          id: 'emergency-trauma',
          icon: 'emergency',
          title: '24/7 Emergency & Trauma',
          subtitle: 'Immediate triage & surgical ICU',
          description:
            'Full round-the-clock emergency casualty staffed with trauma specialists, ready-to-roll operation theaters, defibrillators, blood gas analyzers, and ICU back-up.',
          category: 'emergency',
          bookingValue: 'Emergency Consultation',
        },
      ],
    },
    whyChoose: {
      kicker: 'Uncompromising Quality',
      heading: 'Why Choose Sri Siddhi',
      items: [
        {
          icon: 'precision_manufacturing',
          title: 'German Diode & 4K Laparoscopy',
          description:
            'Equipped with 1470nm wavelength diode lasers and ultra HD 4K endoscopy towers for sub-millimeter surgical accuracy.',
          tone: 'primary',
        },
        {
          icon: 'school',
          title: 'Ex-AIIMS Delhi Trained Specialist',
          description:
            "Every procedure is planned and performed under the direct leadership of Dr. Krishna Goud, bringing Delhi's top medical protocols to Suryapet.",
          tone: 'secondary',
        },
        {
          icon: 'speed',
          title: 'Rapid 24-48 Hr Discharge',
          description:
            'Gentle micro-incisions ensure virtually no blood loss, minimal analgesic dependency, and fast mobilization back to regular daily routines.',
          tone: 'primary',
        },
        {
          icon: 'clean_hands',
          title: 'Class 10,000 Modular OTs',
          description:
            'Laminar air-flow with 99.97% HEPA sterile filters eliminates surgical site contamination and sets gold standards in post-op hygiene.',
          tone: 'secondary',
        },
        {
          icon: 'currency_rupee',
          title: 'Transparent & Insurance Friendly',
          description:
            'Honest billing with zero hidden charges. Dedicated desk assists with private health insurance claims and cashless approvals.',
          tone: 'primary',
        },
      ],
    },
    journey: {
      kicker: 'Simple, Caring Steps',
      heading: 'Your Healing Journey',
      steps: [
        {
          step: 1,
          title: 'Book & Confirm',
          description:
            'Reserve your consultation slot online, via WhatsApp, or over phone call with zero upfront fees.',
          tone: 'primary',
        },
        {
          step: 2,
          title: 'Clinical Consultation',
          description:
            'Meet Dr. Krishna Goud for in-depth diagnostic evaluation, clear ultrasound/endoscopy reviews, and transparent counselling.',
          tone: 'secondary',
        },
        {
          step: 3,
          title: 'Gentle Treatment',
          description:
            'Minimal-access keyhole or laser procedure inside sterile Class 10,000 Modular OTs ensuring zero tissue trauma.',
          tone: 'primary',
        },
        {
          step: 4,
          title: 'Rapid Recovery & Review',
          description:
            'Same-day or next-day discharge, personalized dietary guidelines, and convenient tele-followup support.',
          tone: 'secondary',
        },
      ],
    },
    facilities: {
      kicker: 'Infrastructure',
      heading: 'World-Class Facilities',
      helper: 'Tap any facility photograph to inspect in full detail.',
      inspectPrefix: 'Inspect',
      closePreviewAria: 'Close gallery preview',
      prevAria: 'Previous facility',
      nextAria: 'Next facility',
      items: [
        {
          id: 'campus',
          title: 'Hospital Exterior & Campus',
          subtitle: 'Suryapet Main Campus beside Ravi Sweets Arch with dedicated patient drop-off.',
          alt: 'Sri Siddhi Multi Speciality Hospital Campus in Suryapet',
          icon: 'apartment',
        },
        {
          id: 'modular-ot',
          title: 'Class 10,000 Modular OT with HEPA',
          subtitle:
            'Laminar airflow sterile operation theatre equipped with 4K laparoscopy and 1470nm diode laser systems.',
          alt: 'Modern Class 10000 modular operation theater with HEPA laminar air flow and laparoscopic surgical towers',
          icon: 'medical_services',
        },
        {
          id: 'endoscopy',
          title: 'HD Endoscopy Suite',
          subtitle: 'High-definition upper GI endoscopy and colonoscopy diagnostic unit.',
          alt: 'Modern high definition gastrointestinal endoscopy suite with medical monitors and examination bed',
          icon: 'visibility',
        },
        {
          id: 'rooms',
          title: 'Deluxe Patient Rooms',
          subtitle: 'Air-conditioned private recovery suites designed for restful family stays.',
          alt: 'Comfortable deluxe hospital inpatient private recovery room with adjustable bed and warm lighting',
          icon: 'bed',
        },
        {
          id: 'pharmacy',
          title: '24/7 In-House Pharmacy',
          subtitle:
            'Round-the-clock verified clinical pharmacy stocking surgical and critical-care medicines.',
          alt: 'Clean fully-stocked 24 hour hospital pharmacy counter dispensing prescription medications',
          icon: 'local_pharmacy',
        },
      ],
    },
    testimonials: {
      kicker: 'Real Stories of Healing',
      heading: 'Patient Experiences',
      starsAria: '5 out of 5 stars',
      items: [
        {
          initials: 'SV',
          name: 'S. Venkat Reddy',
          location: 'Suryapet',
          procedure: 'Laparoscopic Gallbladder Removal',
          quote:
            '"I was worried I would have to travel all the way to Hyderabad. Dr. Krishna Goud explained everything clearly. The surgery was keyhole with tiny stitches, and I was back walking the same day!"',
        },
        {
          initials: 'KP',
          name: 'K. Padma',
          location: 'Kodad',
          procedure: 'Diabetic Foot Salvage',
          quote:
            '"Other clinics suggested partial amputation for my father\'s severe diabetic ulcer. Dr. Krishna\'s specialized VAC dressing saved his foot completely. We are eternally grateful."',
        },
        {
          initials: 'MR',
          name: 'Md. Rafeeq',
          location: 'Suryapet',
          procedure: 'Laser Piles Treatment',
          quote:
            '"Laser procedure took less than 30 minutes with zero cuts and no bleeding. I was discharged the very same evening and reopened my grocery shop two days later without pain."',
        },
      ],
    },
    faqs: {
      kicker: 'Helpful Clarity',
      heading: 'Frequently Asked Questions',
      items: [
        {
          id: 'opd-timings',
          question: 'What are the daily OPD consultation timings?',
          answerLines: [
            'Outpatient (OPD) consultations run daily Monday to Saturday:',
            'Emergency Casualty and trauma response are active 24/7 every day.',
          ],
          timings: [
            { label: 'Morning Session', value: '09:00 AM to 01:30 PM' },
            { label: 'Evening Session', value: '05:00 PM to 08:30 PM' },
          ],
        },
        {
          id: 'book-appointment',
          question: 'How do I book an appointment?',
          answerLines: [
            'You can book an immediate slot by filling out the form below, messaging on WhatsApp at +91 94901 23456, or phoning our helpdesk. No advance booking payment is required.',
          ],
        },
        {
          id: 'insurance-aarogyasri',
          question: 'Are Aarogyasri and private insurances accepted?',
          answerLines: [
            'Yes, we provide full insurance documentation support, cashless pre-authorization assistance, and dedicated Aarogyasri guidance to ensure seamless financial clearance.',
          ],
        },
        {
          id: 'emergency-24-7',
          question: 'Is 24/7 emergency casualty available?',
          answerLines: [
            'Yes, our trauma ward, acute abdomen casualty, OT team, and ICU monitoring are active 24 hours a day, 365 days a year with ambulance standby.',
          ],
        },
      ],
    },
    appointment: {
      kicker: 'Fast & Confirmed',
      heading: 'Book a Consultation',
      subtitle: 'Schedule your visit with Dr. Khamampati Krishna Goud.',
      labels: {
        name: 'Patient Full Name',
        phone: 'Mobile Number',
        date: 'Preferred Visit Date',
        specialty: 'Clinical Concern / Speciality',
        note: 'Brief Symptoms or Notes (Optional)',
      },
      placeholders: {
        name: 'e.g. Ramesh Kumar',
        phone: 'e.g. 94901 23456',
        selectSpecialty: 'Select Speciality',
        note: 'Describe symptoms, duration, or previous reports...',
      },
      specialties: [
        { value: 'Laparoscopic Surgery', label: 'Laparoscopic (Gallbladder, Hernia, Appendix)' },
        { value: 'Laser Proctology', label: 'Laser Surgery (Piles, Fissure, Fistula)' },
        { value: 'GI Endoscopy', label: 'GI Endoscopy & Colonoscopy' },
        { value: 'Diabetic Foot Care', label: 'Diabetic Foot Care & Wound Salvage' },
        { value: 'General Surgery', label: 'General Surgery & Abdominal Pain' },
        { value: 'Emergency Consultation', label: '24/7 Emergency Casualty Checkup' },
      ],
      submitBtn: 'Confirm & Book Slot',
      submittingBtn: 'Saving Request...',
      privacyNotice:
        'Privacy first: We only save your name, mobile number, preferred date, and department to coordinate your callback. Please do not share medical history online—discuss clinical details privately with the doctor.',
      whatsappDirectBtn: 'Book Direct via WhatsApp',
      errors: {
        invalid_name: 'Please enter the patient’s full name (2–80 characters).',
        invalid_phone: 'Please enter a valid 10-digit mobile number so our desk can confirm.',
        missing_date: 'Please select a preferred visit date.',
        missing_specialty: 'Please choose a clinical concern or speciality.',
      },
      submitErrors: {
        saveFailed:
          'We could not save your request right now. Please try again or book directly via WhatsApp / phone call.',
        quotaExceeded:
          'Our online booking desk has reached its daily capacity. Please book immediately via WhatsApp or call +91 94901 23456.',
      },
      success: {
        badge: 'Appointment Request Confirmed',
        modalTitle: 'Consultation Request Received',
        modalSubtitlePrefix: 'Thank you, ',
        modalSubtitleMiddle: '. Our hospital coordinator will call ',
        modalSubtitleSuffix: ' to confirm your OPD token time.',
        referenceLabel: 'Reference Number',
        copyReference: 'Copy Reference',
        copiedReference: 'Copied',
        expectedResponseLabel: 'Expected Response Time',
        expectedResponseByTier: {
          emergency: 'Within 10 minutes (24/7 Emergency Desk)',
          standard: 'Within 15–30 minutes (OPD Helpdesk)',
        },
        expectedResponseNoteByTier: {
          emergency: 'Priority casualty triage callback is active round-the-clock.',
          standard: 'Callbacks are placed during 09:00 AM – 08:30 PM; evening requests are prioritized first thing next morning.',
        },
        preferredDateLabel: 'Preferred Date',
        specialtyLabel: 'Speciality',
        bookingFeeLabel: 'Booking Fee',
        bookingFeeValue: 'Zero Advance Required',
        submittedAtLabel: 'Logged At',
        sendWhatsappBtn: 'Send Reference via WhatsApp',
        bookAnotherBtn: 'Book Another Slot',
        doneBtn: 'Done',
        closeModalAria: 'Close appointment confirmation dialog',
        viewDetailsBtn: 'View Confirmation Receipt',
      },
      aside: {
        timingsTitle: 'OPD Consultation Timings',
        morningLabel: 'Monday – Saturday (Morning)',
        morningTime: '09:00 AM – 01:30 PM',
        eveningLabel: 'Monday – Saturday (Evening)',
        eveningTime: '05:00 PM – 08:30 PM',
        casualtyLabel: 'Casualty & Trauma Care',
        casualtyValue: 'Open 24/7 Everyday',
        insuranceTitle: 'Cashless & Aarogyasri Desk',
        insuranceBody:
          'Zero advance payment needed to reserve your consultation slot. Our dedicated billing desk assists with Aarogyasri guidance and private health insurance cashless pre-authorizations.',
      },
      whatsappDefaultMessage:
        'Hello Dr. Krishna Goud, I would like to book a consultation at Sri Siddhi Hospital',
      whatsappBookedTemplate: ({ referenceNumber, name, phone, date, specialtyLabel }) =>
        `Hello Dr. Krishna Goud, I have submitted consultation request ${referenceNumber} for ${name} (+91 ${phone}) on ${date} for ${specialtyLabel}.`,
    },
    contact: {
      kicker: 'Easy Accessibility',
      heading: 'Contact & Location',
      hospitalName: 'Sri Siddhi Multi Speciality Hospital',
      address:
        'H No: 1-2-270/46/C1, Sri Srinagar Colony, Beside Ravi Sweets, Suryapet, Telangana - 508213.',
      landmarks: [
        'Beside Ravi Sweets Arch',
        '5 mins from RTC Bus Stand',
        '3 mins from NH-65',
      ],
      casualtyLabel: '24/7 Casualty & Trauma',
      opdLabel: 'General OPD Appointments',
      mapAlt: 'Map location of Sri Siddhi Multi Speciality Hospital in Suryapet, Telangana',
      mapFallback: 'Sri Srinagar Colony, Suryapet',
      getDirections: 'Get Directions',
      mapUi: {
        regionAria: 'Interactive Google Map showing Sri Siddhi Multi Speciality Hospital in Suryapet',
        openInMaps: 'Open in Maps',
        recenterAria: 'Center map on Sri Siddhi Multi Speciality Hospital',
        toggleDetailsAria: 'Toggle hospital location details popup on map',
        markerTitle: 'Sri Siddhi Multi Speciality Hospital, Suryapet',
        open247Label: 'Open 24/7 · Emergency & OPD',
        loadingLabel: 'Loading interactive map...',
        fallbackNotice: 'Interactive map is currently unavailable. Use Get Directions to navigate directly in Google Maps.',
      },
      footerDescription:
        "Suryapet's dedicated quaternary laparoscopic and diode laser surgical hospital. Ex-AIIMS Delhi surgical expertise, 24/7 round-the-clock emergency casualty.",
      footerLinks: {
        bookAppointment: 'Book Appointment',
        laserSurgery: 'Laser Surgery',
        laparoscopicCare: 'Laparoscopic Care',
        diabeticFoot: 'Diabetic Foot Unit',
        emergency247: 'Emergency 24/7',
        patientFaqs: 'Patient FAQs',
        staffPortal: 'Staff Portal',
      },
      copyrightSuffix: 'All rights reserved.',
      servingDistricts: 'Serving Suryapet, Kodad, Khammam & Nalgonda districts.',
    },
    admin: {
      portalTitle: 'Staff Appointments Desk',
      portalSubtitle: 'Sri Siddhi Multi Speciality Hospital · Suryapet',
      backToSite: 'Back to Hospital Website',
      signOut: 'Sign Out',
      checkingAccess: 'Verifying staff access...',
      signIn: {
        kicker: 'Hospital Staff Only',
        heading: 'Sign in to Manage Appointments',
        description:
          'Authorized hospital coordinators can view incoming consultation requests, call patients to confirm OPD tokens, and update request status in real time.',
        patientNotice:
          'Patients do not need an account to book an appointment. Use the public booking form on the main website.',
        googleBtn: 'Sign in with Google',
        signingIn: 'Signing in...',
        popupClosedError: 'Google sign-in window was closed before completing. Please try again.',
        genericError: 'Could not complete Google Sign-In. Please check your popup blocker and try again.',
      },
      restricted: {
        kicker: 'Access Restricted',
        heading: 'Staff Authorization Required',
        description:
          'Your Google account is signed in, but it is not registered as an authorized Sri Siddhi Hospital staff coordinator.',
        signedInAs: 'Signed in as',
        switchAccountBtn: 'Sign Out & Switch Account',
      },
      dashboard: {
        kicker: 'Live OPD Queue',
        heading: 'Appointment Requests',
        privacyBanner:
          'Minimal patient data only: Only scheduling contact details and department are stored here. Keep all clinical notes in the hospital medical record.',
        stats: {
          total: 'Total Requests',
          pending: 'Pending Callback',
          confirmed: 'Confirmed',
          completed: 'Completed',
          emergencyBadgeSuffix: 'urgent emergency pending',
        },
        filters: {
          all: 'All',
          pending: 'Pending',
          confirmed: 'Confirmed',
          completed: 'Completed',
          cancelled: 'Cancelled',
          allConcerns: 'All Clinical Wings',
          searchPlaceholder: 'Search by name, phone, or SSMH reference...',
        },
        statusLabels: {
          pending: 'Pending',
          confirmed: 'Confirmed',
          completed: 'Completed',
          cancelled: 'Cancelled',
        },
        emergencyTag: '24/7 Emergency',
        fields: {
          preferredDate: 'Preferred Date',
          concern: 'Clinical Concern',
          submitted: 'Logged',
          callPatient: 'Call',
        },
        actions: {
          confirm: 'Confirm',
          complete: 'Mark Completed',
          cancel: 'Cancel',
          reopen: 'Reopen',
          delete: 'Delete',
          confirmDelete: 'Confirm Delete',
          keep: 'Keep',
        },
        emptyTitle: 'No appointment requests yet',
        emptyFiltered: 'No requests match your current filters.',
        loadingList: 'Loading live appointment requests...',
        quotaError:
          'The daily Firestore usage limit has been reached. Requests will resume once quota resets or the Firebase billing plan is upgraded.',
        actionError: 'Could not update the appointment request. Please try again.',
      },
    },
  },
  te: {
    meta: {
      title: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ | సూర్యాపేట',
    },
    header: {
      brandShort: 'శ్రీ సిద్ధి',
      brandFull: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్',
      homeAria: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ హోమ్',
      callTitle: '24/7 ఆసుపత్రికి కాల్ చేయండి',
      bookShort: 'బుక్',
      bookFull: 'అపాయింట్‌మెంట్ బుక్ చేయండి',
      primaryNavAria: 'ప్రధాన నావిగేషన్',
      mobileNavAria: 'మొబైల్ నావిగేషన్',
      languageSwitcherAria: 'ఇంగ్లీష్ మరియు తెలుగు మధ్య భాష మార్చండి',
      nav: {
        overview: 'సమాచారం',
        specialities: 'సేవలు',
        doctors: 'వైద్యులు',
        facilities: 'సదుపాయాలు',
        contact: 'సంప్రదించండి',
      },
    },
    hero: {
      servingDaily: 'ప్రతిరోజూ రోగుల సేవలో',
      casualtyCare: '24/7 అత్యవసర & ట్రామా చికిత్స',
      titlePrimary: 'శ్రీ సిద్ధి',
      titleSecondary: 'మల్టీ స్పెషాలిటీ',
      tagline: 'అత్యాధునిక శస్త్రచికిత్స, మీ ఇంటికి చేరువలో',
      description:
        'సూర్యాపేటలో AIIMS న్యూఢిల్లీ శిక్షణ పొందిన సర్జికల్ నిపుణుల ఆధ్వర్యంలో మినిమల్ యాక్సెస్ లాప్రోస్కోపిక్ మరియు లేజర్ శస్త్రచికిత్స సేవలు.',
      highlights: [
        'మినిమల్ యాక్సెస్ సర్జరీ',
        'లేజర్ చికిత్సలు',
        'మాజీ-AIIMS ఢిల్లీ సర్జన్',
      ],
      bookAppointment: 'అపాయింట్‌మెంట్ బుక్ చేయండి',
      callNow: 'ఇప్పుడే కాల్ చేయండి',
      campusBadge: 'సూర్యాపేట మెయిన్ క్యాంపస్ · రవి స్వీట్స్ పక్కన',
      open247: '24/7 తెరిచి ఉంటుంది',
      buildingAlt: 'సూర్యాపేటలోని శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ ప్రధాన భవనం',
    },
    about: {
      kicker: 'కరుణతో కూడిన ఆధునిక వైద్యం',
      heading: 'ప్రపంచ స్థాయి వైద్యం, మీ కుటుంబానికి సమీపంలో',
      paragraph1Start:
        'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ ఒక స్పష్టమైన వైద్య లక్ష్యంతో స్థాపించబడింది: అత్యాధునిక లాప్రోస్కోపిక్ మరియు లేజర్ శస్త్రచికిత్సలను నేరుగా ',
      regionsHighlight: 'సూర్యాపేట, నల్గొండ, ఖమ్మం మరియు కోదాడ',
      paragraph1End: ' ప్రజలకు అందుబాటులోకి తీసుకురావడం.',
      paragraph2:
        'ఇకపై కుటుంబాలు హైదరాబాద్‌కు ప్రయాణించే శ్రమ, అధిక అత్యవసర ఖర్చులను భరించనవసరం లేదు. జర్మన్ లేజర్ పరికరాలు, HD లాప్రోస్కోపిక్ ఇమేజింగ్ మరియు 24/7 అత్యవసర వైద్య బృందంతో మీ పట్టణంలోనే అత్యుత్తమ చికిత్స పొందవచ్చు.',
      stats: [
        { value: '12+', label: 'సంవత్సరాల అనుభవం', sublabel: 'శస్త్రచికిత్స నైపుణ్యం' },
        { value: '5,000+', label: 'విజయవంతమైన సర్జరీలు', sublabel: 'మినిమల్ యాక్సెస్ విధానం' },
        { value: '15,000+', label: 'చికిత్స పొందిన రోగులు', sublabel: 'వేగవంతమైన కోలుకోవడం' },
        { value: '8+', label: 'క్లినికల్ విభాగాలు', sublabel: 'ప్రత్యేక వైద్య సేవలు' },
      ],
    },
    doctor: {
      kicker: 'ప్రముఖ శస్త్రచికిత్స నిపుణులు',
      name: 'డా. ఖమ్మంపాటి కృష్ణ గౌడ్',
      role: 'చీఫ్ కన్సల్టెంట్ లాప్రోస్కోపిక్ & లేజర్ సర్జన్',
      portraitAlt: 'డా. ఖమ్మంపాటి కృష్ణ గౌడ్, చీఫ్ కన్సల్టెంట్ లాప్రోస్కోపిక్ & లేజర్ సర్జన్',
      aiimsBadge: 'మాజీ రెసిడెంట్, AIIMS న్యూఢిల్లీ',
      expBadge: '12+ సం. అనుభవం',
      quote:
        'శస్త్రచికిత్స నైపుణ్యం ఖచ్చితత్వం మరియు కరుణపై ఆధారపడి ఉంటుంది. ప్రతి కీహోల్ కోత మరియు డయోడ్ లేజర్ ఫైబర్ నొప్పి లేకుండా తక్షణ ఉపశమనం కోసం రూపొందించబడింది.',
      qualificationsTitle: 'అర్హతలు & ఫెలోషిప్‌లు',
      qualifications: [
        { icon: 'school', title: 'MBBS, DNB (జనరల్ & లాప్రోస్కోపీ లేజర్ సర్జన్)' },
        { icon: 'verified', title: 'డిప్లొమా ఇన్ మినిమల్ యాక్సెస్ సర్జరీ (DMAS)' },
        { icon: 'verified', title: 'ఫెలోషిప్ ఇన్ మినిమల్ యాక్సెస్ సర్జరీ (FMAS)' },
        { icon: 'upload_file', title: 'ఫెలోషిప్ ఇన్ జీఐ ఎండోస్కోపీ (FGIE)' },
        { icon: 'medication', title: 'ఫెలోషిప్ ఇన్ కోలోప్రొక్టాలజీ (FISCP)' },
        { icon: 'footprint', title: 'సర్టిఫైడ్ డయాబెటిక్ ఫుట్ కేర్ స్పెషలిస్ట్' },
      ],
    },
    services: {
      kicker: 'ప్రత్యేక క్లినికల్ విభాగాలు',
      heading: 'మా సేవలు & స్పెషాలిటీలు',
      helper: 'అత్యాధునిక చికిత్స వివరాలను చూడటానికి ఏదైనా సేవపై నొక్కండి.',
      filterAria: 'విభాగాల వారీగా వైద్య సేవలను ఫిల్టర్ చేయండి',
      tabs: {
        all: 'అన్ని విభాగాలు (8)',
        surgical: 'శస్త్రచికిత్స (5)',
        diagnostics: 'పరీక్షలు & ఫుట్ కేర్ (2)',
        emergency: '24/7 ట్రామా (1)',
      },
      bookForServicePrefix: 'ఈ విభాగానికి అపాయింట్‌మెంట్:',
      items: [
        {
          id: 'general-surgery',
          icon: 'healing',
          title: 'జనరల్ సర్జరీ',
          subtitle: 'అత్యవసర & ఉదర సంబంధిత శస్త్రచికిత్సలు',
          description:
            'అపెండిక్స్, అత్యవసర ఉదర గాయాలు, పేగు సమస్యలు మరియు మృదు కణజాల శస్త్రచికిత్సలకు 24 గంటల పర్యవేక్షణతో సంపూర్ణ వైద్య సేవలు.',
          category: 'surgical',
          bookingValue: 'General Surgery',
        },
        {
          id: 'laparoscopic-surgery',
          icon: 'vital_signs',
          title: 'లాప్రోస్కోపిక్ సర్జరీ',
          subtitle: 'కీహోల్ 3D ఖచ్చితమైన శస్త్రచికిత్సలు',
          description:
            'పిత్తాశయ రాళ్లు, అపెండిసైటిస్ మరియు హయాటల్ లోపాలకు మిల్లీమీటర్ కోతలతో, తక్కువ నొప్పితో అదే రోజు లేదా 24 గంటల్లో డిశ్చార్జ్ అయ్యే ఆధునిక కీహోల్ సర్జరీ.',
          category: 'surgical',
          bookingValue: 'Laparoscopic Surgery',
        },
        {
          id: 'laser-proctology',
          icon: 'flare',
          title: 'లేజర్ సర్జరీ (ప్రొక్టాలజీ)',
          subtitle: 'పైల్స్, ఫిషర్, ఫిస్టులా & పైలోనిడల్ సైనస్',
          description:
            'నొప్పి లేని డయోడ్ లేజర్ చికిత్స. కోతలు లేవు, కుట్లు లేవు, రక్తస్రావం దాదాపు శూన్యం. రోగులు కొన్ని గంటల్లోనే నడుచుకుంటూ ఇంటికి వెళ్లి 2–3 రోజుల్లో పనులకు తిరిగి వెళ్లవచ్చు.',
          category: 'surgical',
          bookingValue: 'Laser Proctology',
        },
        {
          id: 'gi-endoscopy',
          icon: 'visibility',
          title: 'జీఐ ఎండోస్కోపీ & కోలనోస్కోపీ',
          subtitle: 'హై-డెఫినిషన్ జీర్ణాశయ పరీక్షలు',
          description:
            'సౌకర్యవంతమైన మత్తులో అప్పర్ జీఐ ఎండోస్కోపీ, కోలనోస్కోపీ, అల్సర్ చికిత్స, పాలిప్ స్క్రీనింగ్ మరియు బయాప్సీ పరీక్షలు.',
          category: 'diagnostics',
          bookingValue: 'GI Endoscopy',
        },
        {
          id: 'coloproctology',
          icon: 'medication_liquid',
          title: 'కోలోప్రొక్టాలజీ',
          subtitle: 'సంక్లిష్ట అనోరెక్టల్ & పెల్విక్ ఫ్లోర్ చికిత్స',
          description:
            'మళ్లీ వచ్చే ఫిస్టులా, ప్రోలాప్స్ మరియు దీర్ఘకాలిక పెల్విక్ సమస్యలకు అంతర్జాతీయ స్ఫింక్టర్-సేవింగ్ విధానాలతో ప్రత్యేక చికిత్స.',
          category: 'surgical',
          bookingValue: 'Laser Proctology',
        },
        {
          id: 'diabetic-foot',
          icon: 'do_not_step',
          title: 'డయాబెటిక్ ఫుట్ కేర్ & కాలు సంరక్షణ',
          subtitle: 'కాలు తొలగింపును నివారించే ప్రత్యేక చికిత్స',
          description:
            'ముందస్తు పాదాల పరీక్ష, వాక్యూమ్-అసిస్టెడ్ క్లోజర్ (VAC) థెరపీ, రక్తప్రసరణ పరిశీలన, ఆధునిక బయో-డ్రెస్సింగ్ మరియు ప్రత్యేక పాదరక్షల సూచనలు.',
          category: 'diagnostics',
          bookingValue: 'Diabetic Foot Care',
        },
        {
          id: 'hernia-gallbladder',
          icon: 'grid_view',
          title: 'హెర్నియా & పిత్తాశయ శస్త్రచికిత్స',
          subtitle: 'TAPP, TEP 3D మెష్ రిపేర్లు',
          description:
            'ఇంగ్వినల్, నాభి మరియు ఇన్సిషనల్ హెర్నియాలకు 3D లాప్రోస్కోపిక్ మెష్ అమరిక మరియు సురక్షితమైన పిత్తాశయ రాళ్ల తొలగింపు.',
          category: 'surgical',
          bookingValue: 'Laparoscopic Surgery',
        },
        {
          id: 'emergency-trauma',
          icon: 'emergency',
          title: '24/7 అత్యవసర & ట్రామా సేవలు',
          subtitle: 'తక్షణ ట్రయాజ్ & సర్జికల్ ICU',
          description:
            'ట్రామా నిపుణులు, సిద్ధంగా ఉన్న ఆపరేషన్ థియేటర్లు, డిఫిబ్రిలేటర్లు, బ్లడ్ గ్యాస్ అనలైజర్లు మరియు ICU సదుపాయంతో 24 గంటల అత్యవసర సేవ.',
          category: 'emergency',
          bookingValue: 'Emergency Consultation',
        },
      ],
    },
    whyChoose: {
      kicker: 'రాజీపడని నాణ్యత',
      heading: 'శ్రీ సిద్ధిని ఎందుకు ఎంచుకోవాలి',
      items: [
        {
          icon: 'precision_manufacturing',
          title: 'జర్మన్ డయోడ్ & 4K లాప్రోస్కోపీ',
          description:
            'సబ్-మిల్లీమీటర్ ఖచ్చితత్వం కోసం 1470nm డయోడ్ లేజర్ మరియు అల్ట్రా HD 4K ఎండోస్కోపీ టవర్లతో కూడిన సదుపాయం.',
          tone: 'primary',
        },
        {
          icon: 'school',
          title: 'మాజీ-AIIMS ఢిల్లీ శిక్షణ పొందిన నిపుణులు',
          description:
            'ప్రతి చికిత్స డా. కృష్ణ గౌడ్ ప్రత్యక్ష పర్యవేక్షణలో ఢిల్లీ స్థాయి అత్యుత్తమ వైద్య ప్రమాణాలతో సూర్యాపేటలోనే నిర్వహించబడుతుంది.',
          tone: 'secondary',
        },
        {
          icon: 'speed',
          title: '24–48 గంటల్లో వేగవంతమైన డిశ్చార్జ్',
          description:
            'సున్నితమైన మైక్రో కోతల వల్ల రక్తస్రావం చాలా తక్కువగా ఉండి, తక్కువ మందులతోనే త్వరగా రోజువారీ పనులకు తిరిగి వెళ్లవచ్చు.',
          tone: 'primary',
        },
        {
          icon: 'clean_hands',
          title: 'క్లాస్ 10,000 మాడ్యులర్ ఆపరేషన్ థియేటర్లు',
          description:
            '99.97% HEPA స్టెరైల్ ఫిల్టర్లతో లామినార్ ఎయిర్-ఫ్లో ఇన్ఫెక్షన్ ప్రమాదాన్ని తొలగించి అత్యుత్తమ పరిశుభ్రతను అందిస్తుంది.',
          tone: 'secondary',
        },
        {
          icon: 'currency_rupee',
          title: 'పారదర్శక బిల్లింగ్ & ఇన్సూరెన్స్ సహాయం',
          description:
            'ఎలాంటి దాచిన ఛార్జీలు లేని నిజాయితీ బిల్లింగ్. ప్రైవేట్ హెల్త్ ఇన్సూరెన్స్, క్యాష్‌లెస్ అనుమతులు మరియు ఆరోగ్యశ్రీ సహాయానికి ప్రత్యేక డెస్క్.',
          tone: 'primary',
        },
      ],
    },
    journey: {
      kicker: 'సులభమైన, ఆప్యాయతతో కూడిన దశలు',
      heading: 'మీ ఆరోగ్య ప్రయాణం',
      steps: [
        {
          step: 1,
          title: 'బుకింగ్ & నిర్ధారణ',
          description:
            'ఆన్‌లైన్, వాట్సాప్ లేదా ఫోన్ ద్వారా ఎటువంటి ముందస్తు రుసుము లేకుండా మీ అపాయింట్‌మెంట్ స్లాట్ రిజర్వ్ చేసుకోండి.',
          tone: 'primary',
        },
        {
          step: 2,
          title: 'వైద్య పరీక్ష & సంప్రదింపు',
          description:
            'డా. కృష్ణ గౌడ్‌ను కలిసి పూర్తి పరీక్షలు, అల్ట్రాసౌండ్/ఎండోస్కోపీ రిపోర్ట్ సమీక్ష మరియు స్పష్టమైన చికిత్స సలహా పొందండి.',
          tone: 'secondary',
        },
        {
          step: 3,
          title: 'సున్నితమైన చికిత్స',
          description:
            'స్టెరైల్ క్లాస్ 10,000 మాడ్యులర్ OTలో కణజాలానికి హాని లేని కీహోల్ లేదా లేజర్ శస్త్రచికిత్స.',
          tone: 'primary',
        },
        {
          step: 4,
          title: 'వేగవంతమైన కోలుకోవడం & ఫాలో-అప్',
          description:
            'అదే రోజు లేదా మరుసటి రోజు డిశ్చార్జ్, ఆహార సూచనలు మరియు సులభమైన టెలి-ఫాలోఅప్ సపోర్ట్.',
          tone: 'secondary',
        },
      ],
    },
    facilities: {
      kicker: 'మౌలిక సదుపాయాలు',
      heading: 'ప్రపంచ స్థాయి సదుపాయాలు',
      helper: 'పూర్తి వివరంగా చూడటానికి ఏదైనా ఫోటోపై నొక్కండి.',
      inspectPrefix: 'పరిశీలించండి:',
      closePreviewAria: 'గ్యాలరీ ప్రివ్యూ మూసివేయండి',
      prevAria: 'మునుపటి సదుపాయం',
      nextAria: 'తదుపరి సదుపాయం',
      items: [
        {
          id: 'campus',
          title: 'ఆసుపత్రి భవనం & క్యాంపస్',
          subtitle: 'రవి స్వీట్స్ ఆర్చ్ పక్కన సులభమైన రవాణా సౌకర్యంతో సూర్యాపేట మెయిన్ క్యాంపస్.',
          alt: 'సూర్యాపేటలోని శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ క్యాంపస్',
          icon: 'apartment',
        },
        {
          id: 'modular-ot',
          title: 'HEPA తో క్లాస్ 10,000 మాడ్యులర్ OT',
          subtitle: '4K లాప్రోస్కోపీ మరియు 1470nm డయోడ్ లేజర్‌తో కూడిన స్టెరైల్ ఆపరేషన్ థియేటర్.',
          alt: 'HEPA లామినార్ ఎయిర్ ఫ్లోతో ఆధునిక మాడ్యులర్ ఆపరేషన్ థియేటర్',
          icon: 'medical_services',
        },
        {
          id: 'endoscopy',
          title: 'HD ఎండోస్కోపీ సూట్',
          subtitle: 'హై-డెఫినిషన్ అప్పర్ జీఐ ఎండోస్కోపీ మరియు కోలనోస్కోపీ పరీక్షా విభాగం.',
          alt: 'ఆధునిక హై-డెఫినిషన్ జీఐ ఎండోస్కోపీ విభాగం',
          icon: 'visibility',
        },
        {
          id: 'rooms',
          title: 'డీలక్స్ పేషెంట్ రూమ్స్',
          subtitle: 'కుటుంబ సభ్యుల సౌకర్యం కోసం ప్రశాంతమైన ఎయిర్ కండిషన్డ్ ప్రైవేట్ రికవరీ గదులు.',
          alt: 'సౌకర్యవంతమైన డీలక్స్ ప్రైవేట్ పేషెంట్ గది',
          icon: 'bed',
        },
        {
          id: 'pharmacy',
          title: '24/7 ఇన్-హౌస్ ఫార్మసీ',
          subtitle: 'శస్త్రచికిత్స మరియు అత్యవసర మందులతో 24 గంటలూ అందుబాటులో ఉండే ఆసుపత్రి ఫార్మసీ.',
          alt: '24 గంటల ఆసుపత్రి ఫార్మసీ కౌంటర్',
          icon: 'local_pharmacy',
        },
      ],
    },
    testimonials: {
      kicker: 'నిజమైన ఆరోగ్య కథనాలు',
      heading: 'రోగుల అనుభవాలు',
      starsAria: '5 కి 5 నక్షత్రాలు',
      items: [
        {
          initials: 'SV',
          name: 'ఎస్. వెంకట్ రెడ్డి',
          location: 'సూర్యాపేట',
          procedure: 'లాప్రోస్కోపిక్ పిత్తాశయ శస్త్రచికిత్స',
          quote:
            '"హైదరాబాద్ వెళ్లాల్సి వస్తుందేమోనని ఆందోళన పడ్డాను. డా. కృష్ణ గౌడ్ ప్రతి విషయాన్ని స్పష్టంగా వివరించారు. చిన్న కోతతో కీహోల్ సర్జరీ జరిగింది, అదే రోజు నడవగలిగాను!"',
        },
        {
          initials: 'KP',
          name: 'కె. పద్మ',
          location: 'కోదాడ',
          procedure: 'డయాబెటిక్ ఫుట్ సంరక్షణ',
          quote:
            '"మా నాన్నగారి తీవ్రమైన డయాబెటిక్ పుండుకు ఇతర క్లినిక్‌లు కాలు భాగం తొలగించాలన్నారు. డా. కృష్ణ గారి ప్రత్యేక VAC డ్రెస్సింగ్ ఆయన కాలును పూర్తిగా కాపాడింది. మా కృతజ్ఞతలు."',
        },
        {
          initials: 'MR',
          name: 'మహమ్మద్ రఫీక్',
          location: 'సూర్యాపేట',
          procedure: 'లేజర్ పైల్స్ చికిత్స',
          quote:
            '"లేజర్ చికిత్స 30 నిమిషాల్లోపే కోతలు, రక్తస్రావం లేకుండా పూర్తయింది. అదే సాయంత్రం డిశ్చార్జ్ అయ్యి రెండు రోజుల్లోనే నా కిరాణా షాప్ మళ్లీ ప్రారంభించాను."',
        },
      ],
    },
    faqs: {
      kicker: 'ముఖ్యమైన వివరాలు',
      heading: 'తరచుగా అడిగే ప్రశ్నలు',
      items: [
        {
          id: 'opd-timings',
          question: 'రోజువారీ OPD సంప్రదింపు సమయాలు ఏమిటి?',
          answerLines: [
            'సోమవారం నుండి శనివారం వరకు ప్రతిరోజూ అవుట్‌పేషెంట్ (OPD) సేవలు అందుబాటులో ఉంటాయి:',
            'అత్యవసర కాజువాలిటీ మరియు ట్రామా సేవలు ప్రతిరోజూ 24/7 పనిచేస్తాయి.',
          ],
          timings: [
            { label: 'ఉదయం సెషన్', value: '09:00 AM నుండి 01:30 PM వరకు' },
            { label: 'సాయంత్రం సెషన్', value: '05:00 PM నుండి 08:30 PM వరకు' },
          ],
        },
        {
          id: 'book-appointment',
          question: 'అపాయింట్‌మెంట్ ఎలా బుక్ చేసుకోవాలి?',
          answerLines: [
            'క్రింద ఉన్న ఫారమ్ నింపడం ద్వారా, +91 94901 23456 నంబర్‌కు వాట్సాప్ చేయడం ద్వారా లేదా మా హెల్ప్‌డెస్క్‌కు కాల్ చేసి వెంటనే బుక్ చేసుకోవచ్చు. ముందస్తు చెల్లింపు అవసరం లేదు.',
          ],
        },
        {
          id: 'insurance-aarogyasri',
          question: 'ఆరోగ్యశ్రీ మరియు ప్రైవేట్ ఇన్సూరెన్స్ అంగీకరించబడతాయా?',
          answerLines: [
            'అవును, మేము పూర్తి ఇన్సూరెన్స్ డాక్యుమెంటేషన్ సహాయం, క్యాష్‌లెస్ ప్రీ-ఆథరైజేషన్ మరియు ప్రత్యేక ఆరోగ్యశ్రీ మార్గదర్శకత్వం అందిస్తాము.',
          ],
        },
        {
          id: 'emergency-24-7',
          question: '24/7 అత్యవసర కాజువాలిటీ అందుబాటులో ఉందా?',
          answerLines: [
            'అవును, మా ట్రామా వార్డు, అత్యవసర ఉదర చికిత్స, OT బృందం, ICU పర్యవేక్షణ మరియు అంబులెన్స్ సేవలు సంవత్సరంలో 365 రోజులు 24 గంటలూ అందుబాటులో ఉంటాయి.',
          ],
        },
      ],
    },
    appointment: {
      kicker: 'వేగవంతమైన & నిర్ధారిత బుకింగ్',
      heading: 'అపాయింట్‌మెంట్ బుక్ చేయండి',
      subtitle: 'డా. ఖమ్మంపాటి కృష్ణ గౌడ్‌తో మీ సంప్రదింపు సమయాన్ని నిర్ణయించుకోండి.',
      labels: {
        name: 'రోగి పూర్తి పేరు',
        phone: 'మొబైల్ నంబర్',
        date: 'కోరుకున్న తేదీ',
        specialty: 'వైద్య సమస్య / విభాగం',
        note: 'లక్షణాలు లేదా సూచనలు (ఐచ్ఛికం)',
      },
      placeholders: {
        name: 'ఉదా: రమేష్ కుమార్',
        phone: 'ఉదా: 94901 23456',
        selectSpecialty: 'విభాగాన్ని ఎంచుకోండి',
        note: 'లక్షణాలు, వ్యవధి లేదా పాత రిపోర్ట్ వివరాలు వ్రాయండి...',
      },
      specialties: [
        { value: 'Laparoscopic Surgery', label: 'లాప్రోస్కోపిక్ (పిత్తాశయం, హెర్నియా, అపెండిక్స్)' },
        { value: 'Laser Proctology', label: 'లేజర్ సర్జరీ (పైల్స్, ఫిషర్, ఫిస్టులా)' },
        { value: 'GI Endoscopy', label: 'జీఐ ఎండోస్కోపీ & కోలనోస్కోపీ' },
        { value: 'Diabetic Foot Care', label: 'డయాబెటిక్ ఫుట్ కేర్ & గాయాల సంరక్షణ' },
        { value: 'General Surgery', label: 'జనరల్ సర్జరీ & కడుపు నొప్పి' },
        { value: 'Emergency Consultation', label: '24/7 అత్యవసర కాజువాలిటీ పరీక్ష' },
      ],
      submitBtn: 'స్లాట్ నిర్ధారించండి & బుక్ చేయండి',
      submittingBtn: 'అభ్యర్థన సేవ్ అవుతోంది...',
      privacyNotice:
        'గోప్యతకు ప్రాధాన్యం: మీ కాల్‌బ్యాక్ కోసం పేరు, మొబైల్ నంబర్, తేదీ మరియు విభాగం మాత్రమే సేవ్ చేయబడతాయి. వైద్య చరిత్రను ఆన్‌లైన్‌లో నమోదు చేయవద్దు — డాక్టర్‌తో నేరుగా చర్చించండి.',
      whatsappDirectBtn: 'నేరుగా వాట్సాప్ ద్వారా బుక్ చేయండి',
      errors: {
        invalid_name: 'దయచేసి రోగి పూర్తి పేరును నమోదు చేయండి (2–80 అక్షరాలు).',
        invalid_phone: 'మా డెస్క్ నిర్ధారించడానికి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.',
        missing_date: 'దయచేసి సందర్శన తేదీని ఎంచుకోండి.',
        missing_specialty: 'దయచేసి వైద్య సమస్య లేదా విభాగాన్ని ఎంచుకోండి.',
      },
      submitErrors: {
        saveFailed:
          'ప్రస్తుతం మీ అభ్యర్థనను సేవ్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి లేదా వాట్సాప్ / ఫోన్ ద్వారా బుక్ చేయండి.',
        quotaExceeded:
          'ఆన్‌లైన్ బుకింగ్ డెస్క్ నేటి పరిమితికి చేరుకుంది. దయచేసి వాట్సాప్ లేదా +91 94901 23456 ద్వారా నేరుగా బుక్ చేయండి.',
      },
      success: {
        badge: 'అపాయింట్‌మెంట్ అభ్యర్థన నిర్ధారించబడింది',
        modalTitle: 'మీ అభ్యర్థన నమోదైంది',
        modalSubtitlePrefix: 'ధన్యవాదాలు, ',
        modalSubtitleMiddle: '. మీ OPD టోకెన్ సమయాన్ని నిర్ధారించడానికి మా ఆసుపత్రి కోఆర్డినేటర్ ',
        modalSubtitleSuffix: ' నంబర్‌కు కాల్ చేస్తారు.',
        referenceLabel: 'రిఫరెన్స్ నంబర్',
        copyReference: 'నంబర్ కాపీ చేయండి',
        copiedReference: 'కాపీ అయింది',
        expectedResponseLabel: 'అంచనా స్పందన సమయం',
        expectedResponseByTier: {
          emergency: '10 నిమిషాల్లోపు (24/7 అత్యవసర డెస్క్)',
          standard: '15–30 నిమిషాల్లోపు (OPD హెల్ప్‌డెస్క్)',
        },
        expectedResponseNoteByTier: {
          emergency: 'అత్యవసర ట్రయాజ్ కాల్‌బ్యాక్ 24 గంటలూ అందుబాటులో ఉంటుంది.',
          standard: 'ఉదయం 09:00 – రాత్రి 08:30 మధ్య కాల్‌బ్యాక్ చేయబడుతుంది; రాత్రి అభ్యర్థనలకు మరుసటి ఉదయం ప్రాధాన్యం ఇవ్వబడుతుంది.',
        },
        preferredDateLabel: 'కోరుకున్న తేదీ',
        specialtyLabel: 'విభాగం',
        bookingFeeLabel: 'బుకింగ్ రుసుము',
        bookingFeeValue: 'ముందస్తు చెల్లింపు లేదు',
        submittedAtLabel: 'నమోదు సమయం',
        sendWhatsappBtn: 'రిఫరెన్స్ వాట్సాప్‌లో పంపండి',
        bookAnotherBtn: 'మరో స్లాట్ బుక్ చేయండి',
        doneBtn: 'పూర్తయింది',
        closeModalAria: 'అపాయింట్‌మెంట్ నిర్ధారణ డైలాగ్ మూసివేయండి',
        viewDetailsBtn: 'నిర్ధారణ రసీదు చూడండి',
      },
      aside: {
        timingsTitle: 'OPD సంప్రదింపు సమయాలు',
        morningLabel: 'సోమవారం – శనివారం (ఉదయం)',
        morningTime: '09:00 AM – 01:30 PM',
        eveningLabel: 'సోమవారం – శనివారం (సాయంత్రం)',
        eveningTime: '05:00 PM – 08:30 PM',
        casualtyLabel: 'అత్యవసర & ట్రామా సేవలు',
        casualtyValue: 'ప్రతిరోజూ 24/7 తెరిచి ఉంటుంది',
        insuranceTitle: 'క్యాష్‌లెస్ & ఆరోగ్యశ్రీ డెస్క్',
        insuranceBody:
          'మీ అపాయింట్‌మెంట్ రిజర్వ్ చేసుకోవడానికి ఎటువంటి ముందస్తు చెల్లింపు అవసరం లేదు. మా బిల్లింగ్ డెస్క్ ఆరోగ్యశ్రీ మరియు ప్రైవేట్ ఇన్సూరెన్స్ క్యాష్‌లెస్ అనుమతులకు పూర్తి సహాయం అందిస్తుంది.',
      },
      whatsappDefaultMessage:
        'నమస్కారం డా. కృష్ణ గౌడ్ గారు, నేను శ్రీ సిద్ధి హాస్పిటల్‌లో అపాయింట్‌మెంట్ బుక్ చేసుకోవాలనుకుంటున్నాను',
      whatsappBookedTemplate: ({ referenceNumber, name, phone, date, specialtyLabel }) =>
        `నమస్కారం డా. కృష్ణ గౌడ్ గారు, నేను ${name} (+91 ${phone}) గారి కోసం ${date} తేదీన ${specialtyLabel} విభాగానికి అపాయింట్‌మెంట్ అభ్యర్థన (${referenceNumber}) నమోదు చేశాను.`,
    },
    contact: {
      kicker: 'సులభమైన చేరుబాటు',
      heading: 'సంప్రదింపు & చిరునామా',
      hospitalName: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్',
      address:
        'ఇంటి నం: 1-2-270/46/C1, శ్రీ శ్రీనగర్ కాలనీ, రవి స్వీట్స్ పక్కన, సూర్యాపేట, తెలంగాణ - 508213.',
      landmarks: [
        'రవి స్వీట్స్ ఆర్చ్ పక్కన',
        'RTC బస్టాండ్ నుండి 5 నిమిషాలు',
        'NH-65 నుండి 3 నిమిషాలు',
      ],
      casualtyLabel: '24/7 అత్యవసర & ట్రామా',
      opdLabel: 'జనరల్ OPD అపాయింట్‌మెంట్లు',
      mapAlt: 'సూర్యాపేట, తెలంగాణలోని శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ మ్యాప్',
      mapFallback: 'శ్రీ శ్రీనగర్ కాలనీ, సూర్యాపేట',
      getDirections: 'దారి చూడండి',
      mapUi: {
        regionAria: 'సూర్యాపేటలోని శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ ఇంటరాక్టివ్ గూగుల్ మ్యాప్',
        openInMaps: 'మ్యాప్స్‌లో చూడండి',
        recenterAria: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్‌పై మ్యాప్‌ను కేంద్రీకరించండి',
        toggleDetailsAria: 'మ్యాప్‌లో ఆసుపత్రి చిరునామా వివరాలను చూపించు లేదా మూసివేయి',
        markerTitle: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్, సూర్యాపేట',
        open247Label: '24/7 తెరిచి ఉంటుంది · అత్యవసర & OPD',
        loadingLabel: 'ఇంటరాక్టివ్ మ్యాప్ లోడ్ అవుతోంది...',
        fallbackNotice: 'ఇంటరాక్టివ్ మ్యాప్ ప్రస్తుతం అందుబాటులో లేదు. నేరుగా గూగుల్ మ్యాప్స్‌లో దారి చూడటానికి క్రింది బటన్‌ను నొక్కండి.',
      },
      footerDescription:
        'సూర్యాపేటలో అంకితమైన లాప్రోస్కోపిక్ మరియు డయోడ్ లేజర్ సర్జికల్ హాస్పిటల్. మాజీ-AIIMS ఢిల్లీ నిపుణుల సేవలు, 24/7 అత్యవసర కాజువాలిటీ.',
      footerLinks: {
        bookAppointment: 'అపాయింట్‌మెంట్ బుక్ చేయండి',
        laserSurgery: 'లేజర్ సర్జరీ',
        laparoscopicCare: 'లాప్రోస్కోపిక్ కేర్',
        diabeticFoot: 'డయాబెటిక్ ఫుట్ యూనిట్',
        emergency247: '24/7 అత్యవసర సేవ',
        patientFaqs: 'రోగుల ప్రశ్నలు',
        staffPortal: 'సిబ్బంది పోర్టల్',
      },
      copyrightSuffix: 'సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      servingDistricts: 'సూర్యాపేట, కోదాడ, ఖమ్మం & నల్గొండ జిల్లాల ప్రజల సేవలో.',
    },
    admin: {
      portalTitle: 'సిబ్బంది అపాయింట్‌మెంట్ డెస్క్',
      portalSubtitle: 'శ్రీ సిద్ధి మల్టీ స్పెషాలిటీ హాస్పిటల్ · సూర్యాపేట',
      backToSite: 'ఆసుపత్రి వెబ్‌సైట్‌కు తిరిగి వెళ్లండి',
      signOut: 'సైన్ అవుట్',
      checkingAccess: 'సిబ్బంది అనుమతిని పరిశీలిస్తోంది...',
      signIn: {
        kicker: 'ఆసుపత్రి సిబ్బందికి మాత్రమే',
        heading: 'అపాయింట్‌మెంట్లను నిర్వహించడానికి సైన్ ఇన్ చేయండి',
        description:
          'అధికృత ఆసుపత్రి కోఆర్డినేటర్లు కొత్త అపాయింట్‌మెంట్ అభ్యర్థనలను చూడవచ్చు, రోగులకు కాల్ చేసి OPD సమయాన్ని నిర్ధారించవచ్చు మరియు స్థితిని అప్‌డేట్ చేయవచ్చు.',
        patientNotice:
          'అపాయింట్‌మెంట్ బుక్ చేసుకోవడానికి రోగులకు లాగిన్ అవసరం లేదు. ప్రధాన వెబ్‌సైట్‌లోని బుకింగ్ ఫారమ్ ఉపయోగించండి.',
        googleBtn: 'Google తో సైన్ ఇన్ చేయండి',
        signingIn: 'సైన్ ఇన్ అవుతోంది...',
        popupClosedError: 'పూర్తి కాకముందే Google సైన్-ఇన్ విండో మూసివేయబడింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
        genericError: 'Google సైన్-ఇన్ పూర్తి కాలేదు. దయచేసి పాప్-అప్ అనుమతిని పరిశీలించి మళ్లీ ప్రయత్నించండి.',
      },
      restricted: {
        kicker: 'అనుమతి పరిమితం చేయబడింది',
        heading: 'సిబ్బంది అధికారం అవసరం',
        description:
          'మీ Google ఖాతా సైన్ ఇన్ అయింది, కానీ ఇది శ్రీ సిద్ధి హాస్పిటల్ అధికృత సిబ్బంది జాబితాలో నమోదు కాలేదు.',
        signedInAs: 'సైన్ ఇన్ చేసిన ఖాతా',
        switchAccountBtn: 'సైన్ అవుట్ చేసి ఖాతా మార్చండి',
      },
      dashboard: {
        kicker: 'లైవ్ OPD క్యూ',
        heading: 'అపాయింట్‌మెంట్ అభ్యర్థనలు',
        privacyBanner:
          'కనీస రోగి వివరాలు మాత్రమే: ఇక్కడ కేవలం సంప్రదింపు వివరాలు మరియు విభాగం మాత్రమే నిల్వ చేయబడతాయి. వైద్య రికార్డులను ఆసుపత్రి రిజిస్టర్‌లోనే ఉంచండి.',
        stats: {
          total: 'మొత్తం అభ్యర్థనలు',
          pending: 'పెండింగ్ కాల్‌బ్యాక్',
          confirmed: 'నిర్ధారించబడినవి',
          completed: 'పూర్తయినవి',
          emergencyBadgeSuffix: 'అత్యవసర అభ్యర్థన పెండింగ్',
        },
        filters: {
          all: 'అన్నీ',
          pending: 'పెండింగ్',
          confirmed: 'నిర్ధారితం',
          completed: 'పూర్తయింది',
          cancelled: 'రద్దు',
          allConcerns: 'అన్ని క్లినికల్ విభాగాలు',
          searchPlaceholder: 'పేరు, ఫోన్ లేదా SSMH నంబర్‌తో వెతకండి...',
        },
        statusLabels: {
          pending: 'పెండింగ్',
          confirmed: 'నిర్ధారితం',
          completed: 'పూర్తయింది',
          cancelled: 'రద్దు చేయబడింది',
        },
        emergencyTag: '24/7 అత్యవసరం',
        fields: {
          preferredDate: 'కోరుకున్న తేదీ',
          concern: 'వైద్య విభాగం',
          submitted: 'నమోదు సమయం',
          callPatient: 'కాల్ చేయండి',
        },
        actions: {
          confirm: 'నిర్ధారించండి',
          complete: 'పూర్తయినట్లు గుర్తించండి',
          cancel: 'రద్దు చేయండి',
          reopen: 'మళ్లీ తెరవండి',
          delete: 'తొలగించండి',
          confirmDelete: 'తొలగింపు నిర్ధారించండి',
          keep: 'ఉంచండి',
        },
        emptyTitle: 'ఇంకా అపాయింట్‌మెంట్ అభ్యర్థనలు లేవు',
        emptyFiltered: 'మీ ఫిల్టర్లకు సరిపోయే అభ్యర్థనలు లేవు.',
        loadingList: 'లైవ్ అభ్యర్థనలు లోడ్ అవుతున్నాయి...',
        quotaError:
          'రోజువారీ డేటాబేస్ వినియోగ పరిమితి చేరుకుంది. కోటా రీసెట్ అయిన తర్వాత లేదా ప్లాన్ అప్‌గ్రేడ్ చేసిన తర్వాత మళ్లీ అందుబాటులో ఉంటుంది.',
        actionError: 'అభ్యర్థన స్థితిని అప్‌డేట్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.',
      },
    },
  },
};
