import type { Metadata } from "next";
import { Archivo, Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";
import ScrollProgress from "@/components/ScrollProgress";
import { Cursor } from "@/components/fx";

const display = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Didot", "Georgia", "serif"],
});

// Wide architectural sans for the film headings
const wide = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-wide",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daniel Clarke Real Estate | Toronto & GTA Realtor",
  description:
    "Daniel Clarke, Sales Representative with Royal LePage Signature Realty and The Realty Boutique Team. Buy, sell, lease and invest across Toronto and the GTA with confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${wide.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="grain">
        <IntroLoader />
        <ScrollProgress />
        <Cursor />
        <Navbar />
        <main className="min-h-screen overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
