import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAKIB — Archival Portfolio & Philosophical Canon",
  description:
    "Independent researcher and writer from Bangladesh, building philosophical frameworks that reduce to daily action.",
  openGraph: {
    title: "SAKIB — Archival Portfolio & Philosophical Canon",
    description:
      "Independent researcher and writer from Bangladesh, building philosophical frameworks that reduce to daily action.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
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
      className={`${cormorant.variable} ${inter.variable} ${mono.variable}`}
    >
      <body className="bg-[#0b0a09] text-[#f2e7d3] antialiased selection:bg-[#cfa470]/30 selection:text-[#fff8eb]">
        {children}
      </body>
    </html>
  );
}
