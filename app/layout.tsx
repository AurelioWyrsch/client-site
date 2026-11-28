import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const zilla = localFont({
  src: [
    { path: "./fonts/zilla-slab-600-latin.woff2", weight: "600" },
    { path: "./fonts/zilla-slab-700-latin.woff2", weight: "700" },
  ],
  variable: "--font-zilla",
  display: "swap",
});

const karla = localFont({
  src: "./fonts/karla-latin.woff2",
  weight: "400 700",
  variable: "--font-karla",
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
    <html lang="en" className={`${zilla.variable} ${karla.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
