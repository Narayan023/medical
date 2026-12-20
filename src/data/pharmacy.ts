export interface PharmacyConfig {
  nameEn: string;
  nameMr: string;
  areaEn: string;
  areaMr: string;
  hoursEn: string;
  hoursMr: string;
  deliveryEn: string;
  deliveryMr: string;
  medicalWhatsapp: string;
  labWhatsapp: string;
  displayPhone: string;
  googleMapsUrl: string;
  storeCoordinates?: string;
  googleMapsQuery: string;
  showDemoBadge: boolean;
  rating: string;
  clinicNameEn: string;
  clinicNameMr: string;
  clinicSubtitleEn: string;
  clinicSubtitleMr: string;
}

export interface PathologyTest {
  id: string;
  nameEn: string;
  nameMr: string;
  tagEn?: string;
  tagMr?: string;
}

export interface TimeSlot {
  id: string;
  labelEn: string;
  labelMr: string;
}

/**
 * Centralized business configuration.
 * Edit this file to customize or reuse for another medical store & lab.
 */
export const pharmacyConfig: PharmacyConfig = {
  nameEn: "Moraya Medical & Pathology Lab",
  nameMr: "मोरया मेडिकल आणि पॅथॉलॉजी लॅब",
  areaEn: "Alandi Fata – Nighoje, Pune",
  areaMr: "आळंदी फाटा – निघोजे, पुणे",
  hoursEn: "Open Daily • Closes 12:00 AM",
  hoursMr: "दररोज सुरू • रात्री १२ वाजेपर्यंत",
  deliveryEn: "Home Delivery Available till 5:00 PM",
  deliveryMr: "होम डिलिव्हरी संध्याकाळी ५ वाजेपर्यंत",
  medicalWhatsapp: "919373813910",
  labWhatsapp: "919373813910",
  displayPhone: "+91 9373813910",
  googleMapsUrl: "https://maps.app.goo.gl/PjxRar2MEBsf8vHC6?g_st=ac",
  // Optional: paste "lat,lng" (e.g., "18.7052,73.8541") to launch Google Maps directly into turn-by-turn Directions mode
  storeCoordinates: "",
  googleMapsQuery: "Moraya Medical Alandi Fata Nighoje Pune",
  showDemoBadge: true,
  rating: "5.0",
  clinicNameEn: "Moraya Clinic / Doctor Consultation",
  clinicNameMr: "मोरया क्लिनिक / डॉक्टर सल्ला (OPD)",
  clinicSubtitleEn: "General Physician • Daily OPD Checkups & Follow-ups",
  clinicSubtitleMr: "जनरल फिजिशियन • दररोज तपासणी व वैद्यकीय सल्ला",
};

export const pathologyTests: PathologyTest[] = [
  {
    id: "cbc",
    nameEn: "CBC (Complete Blood Count)",
    nameMr: "CBC (संपूर्ण रक्त तपासणी)",
  },
  {
    id: "blood-sugar",
    nameEn: "Blood Sugar (Fasting / PP)",
    nameMr: "रक्तातील साखर (उपाशीपोटी / जेवणानंतर)",
  },
  {
    id: "thyroid",
    nameEn: "Thyroid Profile",
    nameMr: "थायरॉईड तपासणी (Thyroid Profile)",
  },
  {
    id: "lipid",
    nameEn: "Lipid Profile",
    nameMr: "कोलेस्ट्रॉल / लिपिड प्रोफाइल",
  },
  {
    id: "fever-panel",
    nameEn: "Fever / Dengue / Malaria Panel",
    nameMr: "ताप / डेंग्यू / मलेरिया तपासणी",
  },
  {
    id: "full-body",
    nameEn: "Full Body Checkup",
    nameMr: "संपूर्ण आरोग्य तपासणी (Full Body)",
  },
  {
    id: "vitamins",
    nameEn: "Vitamin D & B12",
    nameMr: "व्हिटॅमिन D आणि B12 तपासणी",
  },
];

export const labTimeSlots: TimeSlot[] = [
  {
    id: "7-9am",
    labelEn: "7:00 – 9:00 AM",
    labelMr: "सकाळी ७:०० – ९:००",
  },
  {
    id: "9-11am",
    labelEn: "9:00 – 11:00 AM",
    labelMr: "सकाळी ९:०० – ११:००",
  },
  {
    id: "evening",
    labelEn: "Evening",
    labelMr: "संध्याकाळी",
  },
];
