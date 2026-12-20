export type Language = "en" | "mr";

export interface UiCopy {
  qrCardButton: string;
  liveStatusPill: string;
  trustedBadge: string;
  genericBrandedTag: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaOrderMedicine: string;
  ctaBookBloodTest: string;
  heroDirectionsLink: string;
  medicineSectionBadge: string;
  medicineSectionTitle: string;
  medicineSectionSubtitle: string;
  modePrescription: string;
  modeRefill: string;
  patientNameLabel: string;
  patientNamePlaceholder: string;
  requiredTag: string;
  addressLabel: string;
  addressPlaceholder: string;
  fulfillmentLabel: string;
  deliveryOption: string;
  pickupOption: string;
  notesLabel: string;
  notesPlaceholderPrescription: string;
  notesPlaceholderRefill: string;
  prescriptionHelper: string;
  orderWhatsappButton: string;
  errorPatientName: string;
  errorAddressForDelivery: string;
  labSectionBadge: string;
  labSectionTitle: string;
  labSectionSubtitle: string;
  selectTestsLabel: string;
  selectAtLeastOneTest: string;
  selectedCountSuffix: string;
  preferredSlotLabel: string;
  labAddressLabel: string;
  labAddressPlaceholder: string;
  bookLabWhatsappButton: string;
  errorLabTests: string;
  errorLabAddress: string;
  labPlaceholderNote: string;
  clinicBadge: string;
  clinicNote: string;
  clinicWhatsappButton: string;
  trustGenericTitle: string;
  trustGenericDesc: string;
  trustLateTitle: string;
  trustLateDesc: string;
  trustDeliveryTitle: string;
  trustDeliveryDesc: string;
  footerAddressHeading: string;
  footerHoursHeading: string;
  callStoreButton: string;
  directionsButton: string;
  demoBannerText: string;
  backToStore: string;
  counterStandeeMode: string;
  pouchStickerMode: string;
  printCardButton: string;
  downloadQrButton: string;
  qrPageTitle: string;
  qrPageSubtitle: string;
  qrScanPrompt: string;
}

export const translations: Record<Language, UiCopy> = {
  en: {
    qrCardButton: "QR Card",
    liveStatusPill: "Open till 12 AM • Home Delivery till 5 PM",
    trustedBadge: "5.0★ Local Trusted Pharmacy & Lab",
    genericBrandedTag: "Generic & Branded Medicines Available",
    heroTitle: "Fast Medicines & Home Blood Tests at Your Doorstep",
    heroSubtitle:
      "Send your prescription or book a morning home blood sample collection directly on WhatsApp — zero app download needed.",
    ctaOrderMedicine: "Order Medicine (WhatsApp)",
    ctaBookBloodTest: "Book Blood Test",
    heroDirectionsLink: "Get Exact Store Directions (Google Maps)",
    medicineSectionBadge: "1-Tap WhatsApp Order",
    medicineSectionTitle: "Order Medicines",
    medicineSectionSubtitle:
      "Quick prescription dispatch or monthly regular refills.",
    modePrescription: "Send Prescription",
    modeRefill: "Monthly Refill (BP / Sugar / Regular)",
    patientNameLabel: "Patient Name",
    patientNamePlaceholder: "Enter patient full name",
    requiredTag: "Required",
    addressLabel: "Landmark / Address",
    addressPlaceholder: "e.g., Near Alandi Fata / Nighoje",
    fulfillmentLabel: "Order Mode",
    deliveryOption: "Home Delivery (till 5 PM)",
    pickupOption: "Store Pickup",
    notesLabel: "Medicine Names / Notes (Optional)",
    notesPlaceholderPrescription:
      "e.g., Quantity needed, or mention if urgent",
    notesPlaceholderRefill:
      "e.g., BP / Sugar tablets, strip names, 15 or 30 days supply",
    prescriptionHelper:
      "Tap below to open WhatsApp — then attach a photo of your doctor's prescription or medicine strip.",
    orderWhatsappButton: "Order Medicine on WhatsApp",
    errorPatientName: "Please enter the patient's name.",
    errorAddressForDelivery:
      "Please enter your landmark or address for home delivery.",
    labSectionBadge: "Home Sample Collection",
    labSectionTitle: "Moraya Pathology Lab",
    labSectionSubtitle:
      "Accurate blood tests with trained technician home visits & WhatsApp reports.",
    selectTestsLabel: "Select Blood Tests",
    selectAtLeastOneTest: "Tap to select one or more tests",
    selectedCountSuffix: "selected",
    preferredSlotLabel: "Preferred Time Slot",
    labAddressLabel: "Address / Landmark for Home Visit",
    labAddressPlaceholder: "e.g., Near Alandi Fata / Nighoje",
    bookLabWhatsappButton: "Book Home Sample Collection on WhatsApp",
    errorLabTests: "Please select at least one blood test.",
    errorLabAddress:
      "Please enter your address or landmark for sample collection.",
    labPlaceholderNote:
      "Demo note: Update labWhatsapp in src/data/pharmacy.ts before live launch.",
    clinicBadge: "Attached Clinic",
    clinicNote:
      "Walk-in & scheduled doctor consultation right beside the medical store.",
    clinicWhatsappButton: "Check OPD Timings / Book Visit on WhatsApp",
    trustGenericTitle: "Generic & Branded",
    trustGenericDesc: "100% genuine stock",
    trustLateTitle: "Open Late (12 AM)",
    trustLateDesc: "Daily midnight care",
    trustDeliveryTitle: "Fast Local Delivery",
    trustDeliveryDesc: "Till 5 PM around Nighoje",
    footerAddressHeading: "Store Location",
    footerHoursHeading: "Timings & Delivery",
    callStoreButton: "Call Store",
    directionsButton: "Get Directions",
    demoBannerText: "Preview Demo • Ready to Customize",
    backToStore: "Back to Store",
    counterStandeeMode: "Counter Standee",
    pouchStickerMode: "Medicine Pouch Sticker",
    printCardButton: "Print Card",
    downloadQrButton: "Download QR PNG",
    qrPageTitle: "Printable Counter & Bag QR",
    qrPageSubtitle:
      "Print for your billing counter standee or cut 4-up stickers for medicine pouches.",
    qrScanPrompt: "Scan with Phone Camera or Google Lens",
  },
  mr: {
    qrCardButton: "QR कार्ड",
    liveStatusPill: "रात्री १२ वाजेपर्यंत सुरू • होम डिलिव्हरी संध्याकाळी ५ पर्यंत",
    trustedBadge: "५.०★ विश्वसनीय मेडिकल आणि पॅथॉलॉजी लॅब",
    genericBrandedTag: "जेनेरिक आणि ब्रँडेड औषधे उपलब्ध",
    heroTitle: "औषधे आणि घरपोच रक्त तपासणी आता थेट WhatsApp वर",
    heroSubtitle:
      "प्रिस्क्रिप्शनचा फोटो पाठवा किंवा सकाळची घरपोच रक्त तपासणी बुक करा — कोणतेही वेगळे अ‍ॅप नको.",
    ctaOrderMedicine: "औषधे मागवा (WhatsApp)",
    ctaBookBloodTest: "रक्त तपासणी बुक करा",
    heroDirectionsLink: "दुकानाचा अचूक पत्ता आणि दिशा (Google Maps)",
    medicineSectionBadge: "१-टॅप WhatsApp ऑर्डर",
    medicineSectionTitle: "औषधे ऑर्डर करा",
    medicineSectionSubtitle:
      "नवीन प्रिस्क्रिप्शन किंवा दरमहा लागणारी नियमित औषधे मागवा.",
    modePrescription: "प्रिस्क्रिप्शन पाठवा",
    modeRefill: "मासिक औषधे (BP / शुगर / नियमित)",
    patientNameLabel: "रुग्णाचे नाव",
    patientNamePlaceholder: "रुग्णाचे पूर्ण नाव लिहा",
    requiredTag: "आवश्यक",
    addressLabel: "जवळचा पत्ता / खूण",
    addressPlaceholder: "उदा. आळंदी फाटा / निघोजे जवळ",
    fulfillmentLabel: "पर्याय निवडा",
    deliveryOption: "होम डिलिव्हरी (संध्याकाळी ५ पर्यंत)",
    pickupOption: "दुकानातून स्वतः नेणे",
    notesLabel: "औषधांची नावे / टीप (ऐच्छिक)",
    notesPlaceholderPrescription:
      "उदा. किती दिवसांची औषधे हवीत किंवा काही विशेष सूचना",
    notesPlaceholderRefill:
      "उदा. BP / शुगरच्या गोळ्या, स्ट्रीपचे नाव, १५ किंवा ३० दिवसांचा साठा",
    prescriptionHelper:
      "खालील बटणावर टॅप करून WhatsApp उघडा — आणि डॉक्टरांच्या चिठ्ठीचा किंवा औषधाच्या स्ट्रीपचा फोटो पाठवा.",
    orderWhatsappButton: "WhatsApp वर औषधे ऑर्डर करा",
    errorPatientName: "कृपया रुग्णाचे नाव लिहा.",
    errorAddressForDelivery:
      "कृपया होम डिलिव्हरीसाठी जवळचा पत्ता किंवा खूण लिहा.",
    labSectionBadge: "घरपोच सॅम्पल कलेक्शन",
    labSectionTitle: "मोरया पॅथॉलॉजी लॅब",
    labSectionSubtitle:
      "प्रशिक्षित तंत्रज्ञांमार्फत घरपोच रक्त संकलन आणि WhatsApp वर रिपोर्ट.",
    selectTestsLabel: "रक्त तपासणी निवडा",
    selectAtLeastOneTest: "एक किंवा अधिक तपासण्या निवडा",
    selectedCountSuffix: "निवडल्या",
    preferredSlotLabel: "योग्य वेळ निवडा",
    labAddressLabel: "सॅम्पल कलेक्शनसाठी पत्ता / खूण",
    labAddressPlaceholder: "उदा. आळंदी फाटा / निघोजे जवळ",
    bookLabWhatsappButton: "WhatsApp वर होम सॅम्पल कलेक्शन बुक करा",
    errorLabTests: "कृपया किमान एक रक्त तपासणी निवडा.",
    errorLabAddress:
      "कृपया घरपोच तपासणीसाठी तुमचा पत्ता किंवा खूण लिहा.",
    labPlaceholderNote:
      "डेमो सूचना: लाइव्ह करण्यासाठी src/data/pharmacy.ts मध्ये labWhatsapp नंबर बदला.",
    clinicBadge: "संलग्न क्लिनिक",
    clinicNote:
      "मेडिकल शेजारीच डॉक्टरांची तपासणी आणि सल्ला सेवा उपलब्ध.",
    clinicWhatsappButton: "OPD वेळ तपासा / WhatsApp वर अपॉइंटमेंट घ्या",
    trustGenericTitle: "जेनेरिक व ब्रँडेड",
    trustGenericDesc: "१००% खात्रीशीर औषधे",
    trustLateTitle: "रात्री १२ पर्यंत सुरू",
    trustLateDesc: "दररोज मध्यरात्रीपर्यंत सेवा",
    trustDeliveryTitle: "जलद स्थानिक डिलिव्हरी",
    trustDeliveryDesc: "निघोजे परिसरात संध्याकाळी ५ पर्यंत",
    footerAddressHeading: "दुकानाचा पत्ता",
    footerHoursHeading: "वेळ आणि डिलिव्हरी",
    callStoreButton: "फोन करा",
    directionsButton: "नकाशा / पत्ता पहा",
    demoBannerText: "प्रिव्ह्यू डेमो • बदलासाठी तयार",
    backToStore: "मुख्य पानावर जा",
    counterStandeeMode: "काउंटर स्टँडी",
    pouchStickerMode: "औषध पाकीट स्टिकर (४ प्रती)",
    printCardButton: "कार्ड प्रिंट करा",
    downloadQrButton: "QR PNG डाउनलोड करा",
    qrPageTitle: "प्रिंट करण्यायोग्य काउंटर आणि बॅग QR",
    qrPageSubtitle:
      "काउंटरवर ठेवण्यासाठी स्टँडी प्रिंट करा किंवा औषधांच्या पिशवीसाठी ४ स्टिकर्स कापून वापरा.",
    qrScanPrompt: "फोन कॅमेरा किंवा Google Lens ने स्कॅन करा",
  },
};
