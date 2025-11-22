import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KisanConnect - Farmer to Buyer Marketplace",
  description: "Connect directly with farmers, check real-time mandi prices, and get weather updates. The best platform for Indian Agriculture.",
  keywords: "Agriculture, Farming, Marketplace, India, Kisan, Mandi Prices, Weather, Crops",
};

import { LanguageProvider } from "@/context/LanguageContext";
import FloatingChatbot from "@/components/FloatingChatbot";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
        <LanguageProvider>
          {children}
          <FloatingChatbot />
        </LanguageProvider>
      </body>
    </html>
  );
}
