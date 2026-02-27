import type { Metadata } from "next";
import "./globals.css";
import { Kanit } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const kanit = Kanit({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-kanit",
});

export const metadata: Metadata = {
  title: "Kong | Portfolio",
  description: "IT Student at Khon Kaen University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={kanit.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        <div className="relative min-h-screen overflow-hidden flex flex-col">
          <Navbar />
          <main className="flex-grow mt-16">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}