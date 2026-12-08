import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const lora = localFont({
  src: "./fonts/lora-latin.woff2",
  weight: "400 700",
  variable: "--font-lora",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 800",
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bäckerei Sonnenberg · Bakery and café on the Dorfplatz",
    template: "%s · Bäckerei Sonnenberg",
  },
  description:
    "Family bakery and café in Sonnenberg since 1961. Zopf, Gipfeli, Nusstorte and bread baked every morning.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
