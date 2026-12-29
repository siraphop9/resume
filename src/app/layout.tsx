import type { Metadata } from "next";
import "./globals.css";
import { MOTION_SCRIPT } from "@/lib/motion-script";
import { IBM_Plex_Sans_Thai, Mali, Mitr } from "next/font/google";

const body = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const display = Mitr({
  subsets: ["latin", "thai"],
  weight: ["500", "600"],
  variable: "--font-mitr",
});

const hand = Mali({
  subsets: ["latin", "thai"],
  weight: "500",
  variable: "--font-mali",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Kong | Portfolio", template: "%s | Kong" },
  description: "ผลงานเว็บและแอปของ Siraphop (ก้อง) นักศึกษา IT มหาวิทยาลัยขอนแก่น ผู้ทำ LinkDonate และ Happy Write",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${hand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} /></head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
