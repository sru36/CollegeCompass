import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCompareBar from "@/components/FloatingCompareBar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CollegeCompass | Discover Your Future",
  description: "A modern College Discovery + Decision Platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 transition-colors duration-200">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <FloatingCompareBar />
        <Footer />
      </body>
    </html>
  );
}
