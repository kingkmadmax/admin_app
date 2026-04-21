"use client"; // Note: Only keep this if you are using hooks like usePathname directly here

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { usePathname } from "next/navigation";

// Components
import Drawer from "@/app/components/Layout/Drower"; // Double check spelling: "Drower" vs "Drawer"
import Header from "@/app/components/Layout/Header";
import Footer from "@/app/components/Layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// IMPORTANT: children must be passed as an argument!
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        <Header />

        <div className="flex flex-1">
          <Drawer />
          {/* Added "flex-1" here so the main content fills the screen */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>

        <Footer />
      </body>
    </html>
  );
}