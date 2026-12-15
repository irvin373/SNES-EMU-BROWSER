import type { Metadata } from "next";
import { Barlow_Condensed, Silkscreen } from "next/font/google";
import type { ReactNode } from "react";
import { COPY } from "./copy";
import "../ui/tokens.css";
import "./globals.css";

const silkscreen = Silkscreen({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-osd",
  fallback: ["monospace"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-plate",
  fallback: ["Arial Narrow", "sans-serif"],
  display: "swap",
});

export const metadata: Metadata = {
  title: COPY.pageTitles.noSignal,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${silkscreen.variable} ${barlowCondensed.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
