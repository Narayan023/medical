"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Camera,
  Check,
  Clock,
  FlaskConical,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Pill,
  QrCode,
  ShieldCheck,
  Star,
  Stethoscope,
  Truck,
} from "lucide-react";
import { MedicalCrossBadge } from "@/components/MedicalCrossBadge";
import {
  labTimeSlots,
  pathologyTests,
  pharmacyConfig,
} from "@/data/pharmacy";
import { Language, translations } from "@/data/translations";
import {
  buildStoreDirectionsUrl,
  buildTelHref,
  buildWhatsappUrl,
  formatClinicInquiryMessage,
  formatLabBookingMessage,
  formatMedicineOrderMessage,
} from "@/lib/whatsapp";

export function PharmacyStorefront() {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  // Section 1: Medicine Order state
  const [orderMode, setOrderMode] = useState<"prescription" | "refill">(
    "prescription"
  );
  const [medPatientName, setMedPatientName] = useState("");
  const [medAddress, setMedAddress] = useState("");
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">(
    "delivery"
  );
  const [medNotes, setMedNotes] = useState("");
  const [medError, setMedError] = useState<string | null>(null);

  // Section 2: Pathology Lab state
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>([
    "cbc",
    "blood-sugar",
  ]);
  const [labPatientName, setLabPatientName] = useState("");
  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    labTimeSlots[0].id
  );
  const [labAddress, setLabAddress] = useState("");
  const [labError, setLabError] = useState<string | null>(null);

  const storeName = lang === "mr" ? pharmacyConfig.nameMr : pharmacyConfig.nameEn;
  const storeArea = lang === "mr" ? pharmacyConfig.areaMr : pharmacyConfig.areaEn;
  const storeHours =
    lang === "mr" ? pharmacyConfig.hoursMr : pharmacyConfig.hoursEn;
  const storeDelivery =
    lang === "mr" ? pharmacyConfig.deliveryMr : pharmacyConfig.deliveryEn;
  const clinicName =
    lang === "mr" ? pharmacyConfig.clinicNameMr : pharmacyConfig.clinicNameEn;
  const clinicSubtitle =
    lang === "mr"
      ? pharmacyConfig.clinicSubtitleMr
      : pharmacyConfig.clinicSubtitleEn;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOrderMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medPatientName.trim()) {
      setMedError(t.errorPatientName);
      return;
    }
    if (fulfillment === "delivery" && !medAddress.trim()) {
      setMedError(t.errorAddressForDelivery);
      return;
    }
    setMedError(null);

    const message = formatMedicineOrderMessage({
      orderType: orderMode,
      patientName: medPatientName,
      address: medAddress,
      fulfillment,
      notes: medNotes,
    });
    const url = buildWhatsappUrl(pharmacyConfig.medicalWhatsapp, message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const toggleTest = (testId: string) => {
    setLabError(null);
    setSelectedTestIds((prev) =>
      prev.includes(testId)
        ? prev.filter((id) => id !== testId)
        : [...prev, testId]
    );
  };

  const handleBookLab = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTestIds.length === 0) {
      setLabError(t.errorLabTests);
      return;
    }
    if (!labPatientName.trim()) {
      setLabError(t.errorPatientName);
      return;
    }
    if (!labAddress.trim()) {
      setLabError(t.errorLabAddress);
      return;
    }
    setLabError(null);

    const selectedTests = pathologyTests
      .filter((test) => selectedTestIds.includes(test.id))
      .map((test) => test.nameEn);
    const slot =
      labTimeSlots.find((s) => s.id === selectedSlotId) ?? labTimeSlots[0];

    const message = formatLabBookingMessage({
      tests: selectedTests,
      patientName: labPatientName,
      timeSlot: slot.labelEn,
      address: labAddress,
    });
    const url = buildWhatsappUrl(pharmacyConfig.labWhatsapp, message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const clinicWhatsappUrl = buildWhatsappUrl(
    pharmacyConfig.medicalWhatsapp,
    formatClinicInquiryMessage()
  );

  const isLabPlaceholder = pharmacyConfig.labWhatsapp.includes("X");

  return (
    <div className="min-h-screen bg-[#E9F5F2] sm:py-6">
      <div className="mx-auto min-h-screen w-full max-w-lg bg-[#F3FAF8] sm:min-h-0 sm:overflow-x-clip sm:rounded-[28px] sm:border sm:border-teal-900/12 sm:shadow-xl sm:shadow-teal-950/10">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-40 border-b border-teal-900/10 bg-white/95 px-4 py-3 backdrop-blur-md sm:rounded-t-[28px]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <MedicalCrossBadge size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold leading-tight text-slate-900">
                  {storeName}
                </p>
                <p className="truncate text-[11px] font-medium text-[#0F766E]">
                  {storeArea}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "en" ? "mr" : "en"))}
                aria-label="Toggle language between English and Marathi"
                className="inline-flex h-8 items-center rounded-full border border-teal-900/15 bg-[#F3FAF8] px-2.5 text-xs font-bold text-[#0F766E] transition hover:bg-teal-50 active:scale-95"
              >
                <span className={lang === "en" ? "text-[#0F766E]" : "text-slate-400"}>
                  EN
                </span>
                <span className="mx-1 text-slate-300">|</span>
                <span className={lang === "mr" ? "text-[#0F766E]" : "text-slate-400"}>
                  मराठी
                </span>
              </button>

              <Link
                href="/qr"
                className="inline-flex h-8 items-center gap-1 rounded-full bg-[#0F766E] px-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-800 active:scale-95"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>{t.qrCardButton}</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="space-y-4 px-4 pb-8 pt-4">
          {/* Hero Trust Banner */}
          <section className="relative overflow-hidden rounded-2xl border border-teal-900/10 bg-white p-5 shadow-sm">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#0F766E]/6"
              aria-hidden="true"
            />

            {/* Live Green Status Pill */}
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
              </span>
              <span>{t.liveStatusPill}</span>
            </div>

            {/* Trust Badges Row */}
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200/80">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                {t.trustedBadge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#F3FAF8] px-2.5 py-1 text-xs font-semibold text-[#0F766E] ring-1 ring-teal-900/10">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                {t.genericBrandedTag}
              </span>
            </div>

            <h1 className="text-xl font-extrabold leading-snug tracking-tight text-slate-900">
              {t.heroTitle}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {t.heroSubtitle}
            </p>

            {/* Two Prominent Action Buttons */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => scrollToSection("medicine-order")}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-green-700/20 transition hover:bg-green-700 active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.ctaOrderMedicine}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("pathology-lab")}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#0F766E]/25 bg-[#F3FAF8] px-4 py-2.5 text-sm font-bold text-[#0F766E] transition hover:bg-teal-100/70 active:scale-[0.99]"
              >
                <FlaskConical className="h-4 w-4 shrink-0" />
                <span>{t.ctaBookBloodTest}</span>
              </button>
            </div>

            <a
              href={buildStoreDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-teal-900/10 bg-[#F3FAF8] px-3.5 py-2 text-xs font-bold text-[#0F766E] transition hover:bg-teal-100/60"
            >
              <Navigation className="h-3.5 w-3.5 shrink-0" />
              <span>{t.heroDirectionsLink}</span>
            </a>
          </section>

          {/* Section 1: 1-Tap WhatsApp Medicine Order Card */}
          <section
            id="medicine-order"
            className="scroll-mt-20 rounded-2xl border border-teal-900/10 bg-white p-5 shadow-sm"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#16A34A]">
                  <Pill className="h-3.5 w-3.5" />
                  {t.medicineSectionBadge}
                </span>
                <h2 className="mt-0.5 text-lg font-extrabold text-slate-900">
                  {t.medicineSectionTitle}
                </h2>
                <p className="text-xs text-slate-500">
                  {t.medicineSectionSubtitle}
                </p>
              </div>
            </div>

            <form onSubmit={handleOrderMedicine} className="space-y-4" noValidate>
              {/* Mode Switch Pills */}
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3FAF8] p-1 ring-1 ring-teal-900/10">
                <button
                  type="button"
                  onClick={() => {
                    setOrderMode("prescription");
                    setMedError(null);
                  }}
                  className={`rounded-lg px-2.5 py-2 text-xs font-bold leading-tight transition ${
                    orderMode === "prescription"
                      ? "bg-[#0F766E] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.modePrescription}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrderMode("refill");
                    setMedError(null);
                  }}
                  className={`rounded-lg px-2.5 py-2 text-xs font-bold leading-tight transition ${
                    orderMode === "refill"
                      ? "bg-[#0F766E] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.modeRefill}
                </button>
              </div>

              {/* Patient Name */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="med-patient-name"
                    className="text-xs font-bold text-slate-700"
                  >
                    {t.patientNameLabel}
                  </label>
                  <span className="text-[11px] font-semibold text-[#DC2626]">
                    * {t.requiredTag}
                  </span>
                </div>
                <input
                  id="med-patient-name"
                  type="text"
                  required
                  value={medPatientName}
                  onChange={(e) => {
                    setMedPatientName(e.target.value);
                    if (medError) setMedError(null);
                  }}
                  placeholder={t.patientNamePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              {/* Fulfillment Mode Toggle */}
              <div>
                <span className="mb-1.5 block text-xs font-bold text-slate-700">
                  {t.fulfillmentLabel}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFulfillment("delivery");
                      setMedError(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      fulfillment === "delivery"
                        ? "border-[#0F766E] bg-[#F3FAF8] text-[#0F766E] ring-1 ring-[#0F766E]/30"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.deliveryOption}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFulfillment("pickup");
                      setMedError(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      fulfillment === "pickup"
                        ? "border-[#0F766E] bg-[#F3FAF8] text-[#0F766E] ring-1 ring-[#0F766E]/30"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.pickupOption}</span>
                  </button>
                </div>
              </div>

              {/* Landmark / Address */}
              <div>
                <label
                  htmlFor="med-address"
                  className="mb-1.5 block text-xs font-bold text-slate-700"
                >
                  {t.addressLabel}
                </label>
                <input
                  id="med-address"
                  type="text"
                  value={medAddress}
                  onChange={(e) => {
                    setMedAddress(e.target.value);
                    if (medError) setMedError(null);
                  }}
                  placeholder={t.addressPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              {/* Optional Medicine Names / Notes */}
              <div>
                <label
                  htmlFor="med-notes"
                  className="mb-1.5 block text-xs font-bold text-slate-700"
                >
                  {t.notesLabel}
                </label>
                <textarea
                  id="med-notes"
                  rows={2}
                  value={medNotes}
                  onChange={(e) => setMedNotes(e.target.value)}
                  placeholder={
                    orderMode === "prescription"
                      ? t.notesPlaceholderPrescription
                      : t.notesPlaceholderRefill
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              {/* Prescription Helper Banner */}
              <div className="flex items-start gap-2.5 rounded-xl border border-teal-800/15 bg-[#F3FAF8] p-3 text-xs leading-relaxed text-teal-950">
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <p className="font-medium">{t.prescriptionHelper}</p>
              </div>

              {medError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-[#DC2626]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{medError}</span>
                </div>
              )}

              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-sm shadow-green-700/20 transition hover:bg-green-700 active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.orderWhatsappButton}</span>
              </button>
            </form>
          </section>

          {/* Section 2: Moraya Pathology Lab (Home Sample Collection) */}
          <section
            id="pathology-lab"
            className="scroll-mt-20 rounded-2xl border border-teal-900/10 bg-white p-5 shadow-sm"
          >
            <div className="mb-4">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                <FlaskConical className="h-3.5 w-3.5" />
                {t.labSectionBadge}
              </span>
              <h2 className="mt-0.5 text-lg font-extrabold text-slate-900">
                {t.labSectionTitle}
              </h2>
              <p className="text-xs text-slate-500">{t.labSectionSubtitle}</p>
            </div>

            <form onSubmit={handleBookLab} className="space-y-4" noValidate>
              {/* Multi-Select Test Chips */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    {t.selectTestsLabel}
                  </span>
                  <span className="rounded-full bg-[#F3FAF8] px-2 py-0.5 text-[11px] font-bold text-[#0F766E] ring-1 ring-teal-900/10">
                    {selectedTestIds.length > 0
                      ? `${selectedTestIds.length} ${t.selectedCountSuffix}`
                      : t.selectAtLeastOneTest}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {pathologyTests.map((test) => {
                    const isSelected = selectedTestIds.includes(test.id);
                    const label = lang === "mr" ? test.nameMr : test.nameEn;

                    return (
                      <button
                        key={test.id}
                        type="button"
                        onClick={() => toggleTest(test.id)}
                        aria-pressed={isSelected}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-left text-xs font-semibold transition ${
                          isSelected
                            ? "border-[#0F766E] bg-[#0F766E] text-white shadow-xs"
                            : "border-slate-200 bg-[#F3FAF8]/60 text-slate-700 hover:border-teal-700/40 hover:bg-[#F3FAF8]"
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lab Patient Name */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="lab-patient-name"
                    className="text-xs font-bold text-slate-700"
                  >
                    {t.patientNameLabel}
                  </label>
                  <span className="text-[11px] font-semibold text-[#DC2626]">
                    * {t.requiredTag}
                  </span>
                </div>
                <input
                  id="lab-patient-name"
                  type="text"
                  required
                  value={labPatientName}
                  onChange={(e) => {
                    setLabPatientName(e.target.value);
                    if (labError) setLabError(null);
                  }}
                  placeholder={t.patientNamePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              {/* Preferred Time Slot Pills */}
              <div>
                <span className="mb-1.5 block text-xs font-bold text-slate-700">
                  {t.preferredSlotLabel}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {labTimeSlots.map((slot) => {
                    const active = selectedSlotId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`rounded-xl border px-2 py-2.5 text-center text-xs font-bold transition ${
                          active
                            ? "border-[#0F766E] bg-[#F3FAF8] text-[#0F766E] ring-1 ring-[#0F766E]/30"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {lang === "mr" ? slot.labelMr : slot.labelEn}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lab Address / Landmark */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="lab-address"
                    className="text-xs font-bold text-slate-700"
                  >
                    {t.labAddressLabel}
                  </label>
                  <span className="text-[11px] font-semibold text-[#DC2626]">
                    * {t.requiredTag}
                  </span>
                </div>
                <input
                  id="lab-address"
                  type="text"
                  required
                  value={labAddress}
                  onChange={(e) => {
                    setLabAddress(e.target.value);
                    if (labError) setLabError(null);
                  }}
                  placeholder={t.labAddressPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              {labError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-[#DC2626]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{labError}</span>
                </div>
              )}

              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-bold text-white shadow-sm shadow-teal-900/20 transition hover:bg-teal-800 active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.bookLabWhatsappButton}</span>
              </button>

              {pharmacyConfig.showDemoBadge && isLabPlaceholder && (
                <p className="text-center text-[11px] font-medium text-slate-400">
                  {t.labPlaceholderNote}
                </p>
              )}
            </form>
          </section>

          {/* Section 3: Attached Clinic / Doctor OPD Card */}
          <section className="rounded-2xl border border-teal-900/10 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626] ring-1 ring-red-200/70">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                  {t.clinicBadge}
                </span>
                <h2 className="text-base font-extrabold text-slate-900">
                  {clinicName}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">{clinicSubtitle}</p>
                <p className="mt-1.5 text-xs font-medium text-slate-600">
                  {t.clinicNote}
                </p>
              </div>
            </div>

            <a
              href={clinicWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#16A34A]/30 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-[#16A34A] transition hover:bg-emerald-100 active:scale-[0.99]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{t.clinicWhatsappButton}</span>
            </a>
          </section>

          {/* Trust Strip: 3 Compact Feature Cards */}
          <section
            aria-label="Store highlights"
            className="grid grid-cols-3 gap-2.5"
          >
            <div className="rounded-2xl border border-teal-900/10 bg-white p-3 text-center shadow-xs">
              <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3FAF8] text-[#0F766E]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <p className="text-xs font-bold leading-tight text-slate-900">
                {t.trustGenericTitle}
              </p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                {t.trustGenericDesc}
              </p>
            </div>

            <div className="rounded-2xl border border-teal-900/10 bg-white p-3 text-center shadow-xs">
              <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3FAF8] text-[#0F766E]">
                <Clock className="h-4 w-4" />
              </div>
              <p className="text-xs font-bold leading-tight text-slate-900">
                {t.trustLateTitle}
              </p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                {t.trustLateDesc}
              </p>
            </div>

            <div className="rounded-2xl border border-teal-900/10 bg-white p-3 text-center shadow-xs">
              <div className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3FAF8] text-[#0F766E]">
                <Truck className="h-4 w-4" />
              </div>
              <p className="text-xs font-bold leading-tight text-slate-900">
                {t.trustDeliveryTitle}
              </p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                {t.trustDeliveryDesc}
              </p>
            </div>
          </section>

          {/* Footer */}
          <footer className="rounded-2xl border border-teal-900/10 bg-white p-5 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t.footerAddressHeading}
                  </p>
                  <p className="text-sm font-bold text-slate-900">{storeName}</p>
                  <p className="text-xs text-slate-600">{storeArea}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t.footerHoursHeading}
                  </p>
                  <p className="text-xs font-semibold text-slate-800">
                    {storeHours}
                  </p>
                  <p className="text-xs font-medium text-[#16A34A]">
                    {storeDelivery}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={buildTelHref()}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-2 text-xs font-bold text-white transition hover:bg-teal-800 active:scale-[0.99]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{t.callStoreButton}</span>
              </a>

              <a
                href={buildStoreDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F3FAF8] px-3 py-2 text-xs font-bold text-[#0F766E] transition hover:bg-teal-100/70 active:scale-[0.99]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>{t.directionsButton}</span>
              </a>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
              <span>{pharmacyConfig.displayPhone}</span>
              <Link
                href="/qr"
                className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
              >
                <QrCode className="h-3 w-3" />
                <span>{t.qrCardButton}</span>
              </Link>
            </div>

            {pharmacyConfig.showDemoBadge && (
              <div className="mt-3 rounded-xl border border-dashed border-teal-900/20 bg-[#F3FAF8] px-3 py-2 text-center text-[11px] font-semibold text-[#0F766E]">
                {t.demoBannerText}
              </div>
            )}
          </footer>
        </main>
      </div>
    </div>
  );
}
