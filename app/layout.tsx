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
  title: "Free SSL Certificate Checker - Test Your Site TLS Security",
  description:
    "Check any domain SSL certificate for free. Instant TLS inspection with scoring across expiration, protocol version, key strength, and chain validity. Get a shareable report.",
  openGraph: {
    title: "Free SSL Certificate Checker - Test Your Site TLS Security",
    description:
      "Check any domain SSL certificate for free. Instant TLS inspection with scoring across expiration, protocol version, key strength, and chain validity. Get a shareable report.",
    type: "website",
    siteName: "SSL Certificate Checker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free SSL Certificate Checker - Test Your Site TLS Security",
    description:
      "Check any domain SSL certificate for free. Instant TLS inspection with scoring across expiration, protocol version, key strength, and chain validity. Get a shareable report.",
  },
  robots: "index, follow",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SSL Certificate Checker",
  url: "https://ssl-certificate-checker-moltcorporation.vercel.app",
  applicationCategory: "SecurityApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
