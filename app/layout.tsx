import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Everlast IT — Accomplishing new heights together",
  description:
    "Everlast IT delivers world-class web, mobile, and UI/UX engineering with cinematic craftsmanship. Build, scale, dominate.",
  keywords: [
    "IT development",
    "Web design",
    "Mobile apps",
    "Everlast IT",
    "Software engineering",
    "UI/UX design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark scroll-smooth`}>
      <body className="bg-background font-sans antialiased">{children}</body>
    </html>
  );
}
