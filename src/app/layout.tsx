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
  title: "Kaviyarasan K | AI Full Stack Developer",
  description: "Personal portfolio of Kaviyarasan K, an AI Full Stack Developer specializing in premium web experiences and AI-powered automation.",
};

import GlobalScene from "@/components/GlobalScene";
import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-primary selection:text-background`}
      >
        <GlobalScene />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
