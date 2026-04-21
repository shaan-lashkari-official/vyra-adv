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
  title: "VYRA.ADV — Autonomous Driving Vehicle | Robofest Gujarat 5.0",
  description:
    "An AI-powered fully autonomous 4WD robot that placed 3rd at India's biggest robotics competition. Built by two teenagers over 8 months. Rs. 3,25,000 in prize money.",
  keywords: [
    "VYRA",
    "autonomous driving",
    "robotics",
    "Robofest",
    "Gujarat",
    "AI",
    "Raspberry Pi",
    "YOLO",
    "computer vision",
  ],
  openGraph: {
    title: "VYRA.ADV — 3rd Place at Robofest Gujarat 5.0",
    description:
      "An AI-powered fully autonomous 4WD robot built by two teenagers. 8 months. 33 chassis iterations. Rs. 3,25,000 in prize money.",
    type: "website",
    siteName: "VYRA.ADV",
  },
  twitter: {
    card: "summary_large_image",
    title: "VYRA.ADV — 3rd Place at Robofest Gujarat 5.0",
    description:
      "An AI-powered fully autonomous 4WD robot built by two teenagers. 8 months. Rs. 3,25,000 in prize money.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
