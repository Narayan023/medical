import { pharmacyConfig } from "@/data/pharmacy";

export function buildWhatsappUrl(phone: string, message: string): string {
  const cleanPhone = phone.trim();
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildStoreDirectionsUrl(): string {
  const coords = pharmacyConfig.storeCoordinates?.trim();
  if (coords) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coords)}`;
  }
  const directUrl = pharmacyConfig.googleMapsUrl?.trim();
  if (directUrl) {
    return directUrl;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pharmacyConfig.googleMapsQuery)}`;
}

export function buildTelHref(displayPhone: string = pharmacyConfig.displayPhone): string {
  const digits = displayPhone.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

export interface MedicineOrderPayload {
  orderType: "prescription" | "refill";
  patientName: string;
  address: string;
  fulfillment: "delivery" | "pickup";
  notes: string;
}

export function formatMedicineOrderMessage(payload: MedicineOrderPayload): string {
  const orderTypeLabel =
    payload.orderType === "prescription"
      ? "Send Prescription (नवीन प्रिस्क्रिप्शन)"
      : "Monthly Refill - BP / Sugar / Regular (मासिक औषधे)";

  const fulfillmentLabel =
    payload.fulfillment === "delivery"
      ? "Home Delivery (till 5:00 PM)"
      : "Store Pickup (Self-pickup)";

  const lines = [
    `*New Medicine Order - ${pharmacyConfig.nameEn}*`,
    `Order Type: ${orderTypeLabel}`,
    `Patient Name: ${payload.patientName.trim()}`,
    `Delivery Mode: ${fulfillmentLabel}`,
    `Landmark / Address: ${payload.address.trim() || "Store Pickup"}`,
  ];

  if (payload.notes.trim()) {
    lines.push(`Medicines / Notes: ${payload.notes.trim()}`);
  }

  if (payload.orderType === "prescription") {
    lines.push("", "Note: Attaching prescription / medicine strip photo next.");
  }

  return lines.join("\n");
}

export interface LabBookingPayload {
  tests: string[];
  patientName: string;
  timeSlot: string;
  address: string;
}

export function formatLabBookingMessage(payload: LabBookingPayload): string {
  const lines = [
    `*Home Blood Sample Collection - ${pharmacyConfig.nameEn}*`,
    `Patient Name: ${payload.patientName.trim()}`,
    `Preferred Time Slot: ${payload.timeSlot}`,
    `Address / Landmark: ${payload.address.trim()}`,
    `Selected Tests (${payload.tests.length}):`,
    ...payload.tests.map((test, index) => `  ${index + 1}. ${test}`),
  ];

  return lines.join("\n");
}

export function formatClinicInquiryMessage(): string {
  return [
    `*Doctor OPD Inquiry - ${pharmacyConfig.clinicNameEn}*`,
    `Store: ${pharmacyConfig.nameEn} (${pharmacyConfig.areaEn})`,
    "Hello, please share today's doctor OPD timings and consultation availability.",
  ].join("\n");
}
