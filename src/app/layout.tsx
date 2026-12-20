import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { pharmacyConfig } from "@/data/pharmacy";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans-en",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-sans-mr",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

const siteTitle = `${pharmacyConfig.nameEn} | ${pharmacyConfig.areaEn}`;
const siteDescription = `Order medicines on WhatsApp or book home blood sample collection in ${pharmacyConfig.areaEn}. ${pharmacyConfig.hoursEn}. ${pharmacyConfig.deliveryEn}.`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  applicationName: pharmacyConfig.nameEn,
  keywords: [
    "Moraya Medical",
    "Pathology Lab",
    "Alandi Fata",
    "Nighoje",
    "Pune",
    "WhatsApp Medicine Order",
    "Home Blood Test Collection",
    "Pharmacy Pune",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_IN",
    alternateLocale: ["mr_IN"],
    siteName: pharmacyConfig.nameEn,
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F766E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${notoDevanagari.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#F3FAF8] text-slate-900 font-sans selection:bg-[#0F766E]/15 selection:text-[#0F766E]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
