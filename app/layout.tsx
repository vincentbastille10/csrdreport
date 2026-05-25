import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "CSRDReport — Rapports CSRD conformes par IA",
    template: "%s | CSRDReport",
  },
  description:
    "Générez des rapports CSRD conformes à la directive européenne en quelques heures grâce à l'IA. Double matérialité, indicateurs ESG, publication automatique.",
  keywords: [
    "CSRD",
    "rapport durabilité",
    "ESG",
    "double matérialité",
    "directive durabilité",
    "reporting CSRD",
    "conformité CSRD",
  ],
  authors: [{ name: "CSRDReport" }],
  creator: "CSRDReport",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://csrdreport.fr",
    title: "CSRDReport — Rapports CSRD conformes par IA",
    description:
      "Générez des rapports CSRD conformes à la directive européenne en quelques heures grâce à l'IA.",
    siteName: "CSRDReport",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CSRDReport — Rapports CSRD conformes par IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSRDReport — Rapports CSRD conformes par IA",
    description:
      "Générez des rapports CSRD conformes à la directive européenne en quelques heures grâce à l'IA.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://csrdreport.fr"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen bg-[#0F172A] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
