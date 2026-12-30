import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Venny Studio - Fikirden Gerçeğe, Her Alanda",
  description: "Medya, organizasyon ve reklam dünyasında markanızı bir adım öne taşıyoruz. Yaratıcı çözümler ve profesyonel hizmetler.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
