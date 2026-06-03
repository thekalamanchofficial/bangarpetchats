import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/data";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: `${brand.name} | White Pani Puri & Karnataka Chaat — Bengaluru`,
  description: brand.shortDescription,
  keywords: [
    "Bangarpet Chats",
    "white pani puri",
    "masala puri Bangalore",
    "street food Bengaluru",
    "vegetarian chaat",
  ],
  openGraph: {
    title: brand.name,
    description: brand.shortDescription,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
