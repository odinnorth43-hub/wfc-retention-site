import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RetainIQ — Turn Every Customer Into a Repeat Customer",
  description:
    "The simple QR-based system that builds your customer database, sends automated follow-ups, and generates 5-star Google reviews — on autopilot.",
  keywords:
    "customer retention, QR code marketing, SMS marketing, local business, repeat customers, Google reviews",
  openGraph: {
    title: "RetainIQ — Turn Every Customer Into a Repeat Customer",
    description:
      "The simple QR-based system that builds your customer database, sends automated follow-ups, and generates 5-star Google reviews — on autopilot.",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "RetainIQ — Turn Every Customer Into a Repeat Customer",
    description:
      "The simple QR-based system that builds your customer database, sends automated follow-ups, and generates 5-star Google reviews — on autopilot.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`antialiased ${inter.className}`}>{children}</body>
    </html>
  );
}
