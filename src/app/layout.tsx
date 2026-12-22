import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ME Construction And Interiors | Bengaluru Home Interiors & 3D Studio",
  description:
    "One stop for all your dream homes. End-to-end 2BHK, 3BHK & 4BHK residential interiors, modular kitchens, wardrobes, false ceilings, and civil work across South Bengaluru including Brigade Seven Gardens & Sattva Misty Charm.",
  keywords: [
    "ME Construction And Interiors",
    "Interior Designers South Bengaluru",
    "Brigade Seven Gardens interiors",
    "Sattva Misty Charm interiors",
    "2BHK 3BHK modular kitchen Bangalore",
    "Interiors by Nagaraj",
    "factory to site interiors Bangalore",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased bg-[var(--bg-base)] text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
