"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  Download,
  LayoutGrid,
  Printer,
  QrCode,
  Scissors,
  Smartphone,
} from "lucide-react";
import { MedicalCrossBadge } from "@/components/MedicalCrossBadge";
import { pharmacyConfig } from "@/data/pharmacy";

type CardMode = "standee" | "sticker";

const emptySubscribe = () => () => {};

function useDynamicOrigin(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "https://moraya-medical.vercel.app"
  );
}

export default function QrCardPage() {
  const [mode, setMode] = useState<CardMode>("standee");
  const origin = useDynamicOrigin();
  const downloadCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPng = () => {
    const canvas = downloadCanvasRef.current;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "moraya-medical-qr.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#E9F5F2] pb-12 print:min-h-0 print:bg-white print:pb-0">
      {/* Hidden high-res canvas used strictly for crisp PNG export */}
      <div className="sr-only" aria-hidden="true">
        <QRCodeCanvas
          ref={downloadCanvasRef}
          value={origin}
          size={1024}
          level="H"
          marginSize={4}
          bgColor="#FFFFFF"
          fgColor="#0F172A"
        />
      </div>

      {/* Top Controls (hidden when printing) */}
      <div className="print:hidden sticky top-0 z-40 border-b border-teal-900/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F3FAF8] px-3 text-xs font-bold text-[#0F766E] transition hover:bg-teal-100/70"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Store</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#0F766E]/25 bg-white px-3 text-xs font-bold text-[#0F766E] transition hover:bg-[#F3FAF8] active:scale-95"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download QR PNG</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800 active:scale-95"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Card</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F3FAF8] p-1 ring-1 ring-teal-900/10">
              <button
                type="button"
                onClick={() => setMode("standee")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                  mode === "standee"
                    ? "bg-[#0F766E] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>Counter Standee</span>
              </button>

              <button
                type="button"
                onClick={() => setMode("sticker")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                  mode === "sticker"
                    ? "bg-[#0F766E] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Medicine Pouch Sticker</span>
              </button>
            </div>

            <p className="truncate text-[11px] font-medium text-slate-500">
              QR Link:{" "}
              <span className="font-mono font-semibold text-[#0F766E]">
                {origin}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Printable Content */}
      <main className="mx-auto max-w-3xl px-4 pt-6 print:max-w-none print:px-0 print:pt-0">
        {mode === "standee" ? (
          <div className="mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-[#0F766E] bg-white shadow-xl print:max-w-[138mm] print:shadow-none">
            {/* Top Brand Header */}
            <div className="bg-[#0F766E] px-6 py-5 text-center text-white">
              <div className="mx-auto mb-2.5 flex w-fit items-center justify-center rounded-2xl bg-white/15 p-1.5 ring-1 ring-white/25">
                <MedicalCrossBadge size="md" />
              </div>
              <h1 className="text-xl font-extrabold leading-snug tracking-tight">
                मोरया मेडिकल &amp; पॅथॉलॉजी लॅब
              </h1>
              <p className="mt-0.5 text-sm font-bold text-teal-50">
                Moraya Medical &amp; Pathology Lab
              </p>
              <p className="mt-1.5 inline-block rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold text-teal-50">
                {pharmacyConfig.areaMr} • {pharmacyConfig.areaEn}
              </p>
            </div>

            {/* Center QR + Callout */}
            <div className="px-6 py-6 text-center">
              <div className="space-y-1">
                <p className="text-base font-extrabold leading-snug text-slate-900">
                  WhatsApp वरून औषधे मागवा व रक्त तपासणी बुक करा
                </p>
                <p className="text-xs font-semibold text-[#0F766E]">
                  Scan to Order Medicines &amp; Blood Tests on WhatsApp
                </p>
              </div>

              <div className="mx-auto my-5 inline-flex flex-col items-center rounded-2xl border-2 border-[#0F766E]/25 bg-[#F3FAF8] p-4">
                <div className="rounded-xl bg-white p-3 shadow-xs ring-1 ring-slate-200">
                  <QRCodeSVG
                    value={origin}
                    size={220}
                    level="H"
                    marginSize={1}
                    bgColor="#FFFFFF"
                    fgColor="#0F172A"
                    title="Moraya Medical & Pathology Lab QR Code"
                  />
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E]">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Phone Camera / Google Lens ने स्कॅन करा</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-[#16A34A] ring-1 ring-emerald-200">
                  1-Tap WhatsApp Order
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-700">
                  {pharmacyConfig.displayPhone}
                </span>
              </div>
            </div>

            {/* Bottom Timing Bar */}
            <div className="border-t border-teal-900/10 bg-[#0F766E] px-4 py-3 text-center text-xs font-bold text-white">
              होम डिलिव्हरी: संध्याकाळी ५ पर्यंत • दुकान रात्री १२ पर्यंत सुरू
            </div>
          </div>
        ) : (
          <div>
            <div className="print:hidden mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0F766E]">
              <Scissors className="h-3.5 w-3.5" />
              <span>4-up sheet — print on A4 and cut along dashed lines</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-3">
              {[1, 2, 3, 4].map((slotNumber) => (
                <article
                  key={slotNumber}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-dashed border-slate-400 bg-white p-3.5 text-center shadow-xs print:break-inside-avoid print:shadow-none"
                >
                  {/* Sticker Header */}
                  <div className="flex items-center justify-center gap-2 border-b border-teal-900/10 pb-2.5">
                    <MedicalCrossBadge size="sm" />
                    <div className="text-left">
                      <h2 className="text-xs font-extrabold leading-tight text-slate-900">
                        मोरया मेडिकल &amp; पॅथॉलॉजी लॅब
                      </h2>
                      <p className="text-[10px] font-bold text-[#0F766E]">
                        Moraya Medical &amp; Pathology Lab
                      </p>
                    </div>
                  </div>

                  {/* Sticker Body */}
                  <div className="my-2.5 space-y-2">
                    <div>
                      <p className="text-[11px] font-extrabold leading-snug text-slate-900">
                        WhatsApp वरून औषधे मागवा व रक्त तपासणी बुक करा
                      </p>
                      <p className="text-[10px] font-semibold text-[#0F766E]">
                        Scan to Order Medicines &amp; Blood Tests on WhatsApp
                      </p>
                    </div>

                    <div className="mx-auto inline-block rounded-xl border border-[#0F766E]/20 bg-white p-2">
                      <QRCodeSVG
                        value={origin}
                        size={132}
                        level="H"
                        marginSize={1}
                        bgColor="#FFFFFF"
                        fgColor="#0F172A"
                        title={`Moraya Medical QR Sticker ${slotNumber}`}
                      />
                    </div>
                  </div>

                  {/* Sticker Bottom Bar */}
                  <div className="rounded-lg bg-[#0F766E] px-2.5 py-1.5 text-[10px] font-bold leading-snug text-white">
                    होम डिलिव्हरी: संध्याकाळी ५ पर्यंत • दुकान रात्री १२ पर्यंत सुरू
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
