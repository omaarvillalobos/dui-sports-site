import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dui-sports.vercel.app"),
  title: {
    default: "DUI Sports — Viste como entrenas",
    template: "%s | DUI Sports",
  },
  description:
    "Streetwear y gymwear para gym-goers. Playeras, pants, hoodies y compresión. Envíos a CDMX y Puebla.",
  applicationName: "DUI Sports",
  keywords: [
    "streetwear",
    "gymwear",
    "ropa gym mexico",
    "playeras gym",
    "hoodies streetwear",
    "DUI Sports",
  ],
  openGraph: {
    title: "DUI Sports — Viste como entrenas",
    description:
      "Streetwear y gymwear inspirado en las marcas que te gustan. Envíos a CDMX y Puebla.",
    url: "https://dui-sports.vercel.app",
    siteName: "DUI Sports",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DUI Sports — Viste como entrenas",
    description:
      "Streetwear y gymwear para gym-goers. Envíos a CDMX y Puebla.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-text font-body">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
