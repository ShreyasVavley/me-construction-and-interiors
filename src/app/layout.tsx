import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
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
  title: "ME Construction & Interiors | Bengaluru Home Interiors & 3D Studio",
  description:
    "Modular kitchens, wardrobes, false ceilings, and turnkey civil work for 2, 3, and 4 BHK homes across South Bengaluru. Supervised directly by Nagaraj.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased bg-[#FAF7F2] text-[#1B2028]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
