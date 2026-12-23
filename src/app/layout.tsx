import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const veraSans = localFont({
  src: [
    { path: "./fonts/Vera.ttf", weight: "400", style: "normal" },
    { path: "./fonts/VeraIt.ttf", weight: "400", style: "italic" },
    { path: "./fonts/VeraBd.ttf", weight: "700", style: "normal" },
    { path: "./fonts/VeraBI.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-vera",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://me-construction-and-interiors.vercel.app"),
  title: "ME Construction & Interiors | Bengaluru Home Interiors & 3D Studio",
  description:
    "Modular kitchens, wardrobes, false ceilings, and turnkey civil work for 2, 3, and 4 BHK homes across South Bengaluru. Supervised directly by Nagaraj.",
  openGraph: {
    title: "ME Construction & Interiors",
    description:
      "Turnkey civil work, modular kitchens, and complete home interiors across Bengaluru.",
    images: [{ url: "/brand/ME-Full-Square.png", width: 1080, height: 1080, alt: "ME Construction & Interiors" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ME Construction & Interiors",
    description:
      "Turnkey civil work, modular kitchens, and complete home interiors across Bengaluru.",
    images: ["/brand/ME-Full-Square.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={veraSans.variable}>
      <body className="min-h-screen antialiased bg-[#FEFAF7] text-[#061E49]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
