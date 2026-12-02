import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pendekin URL - Link Shortener Cepat & Gratis",
  description: "Alat untuk memendekkan URL panjang menjadi link pendek yang rapi. Cocok untuk media sosial, blog, dan bisnis Anda.",
  keywords: ["link shortener", "pendekin url", "short link", "pemendek link", "url pendek"],
  authors: [{ name: "Kofi" }],
  openGraph: {
    title: "Pendekin URL - Link Shortener Cepat & Gratis",
    description: "Alat untuk memendekkan URL panjang menjadi link pendek yang rapi.",
    url: "https://uslex.vercel.app",
    siteName: "Pendekin URL",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pendekin URL - Link Shortener",
    description: "Alat untuk memendekkan URL panjang menjadi link pendek yang rapi.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4F4F0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${spaceGrotesk.variable} ${plusJakarta.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}