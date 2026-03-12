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
  title: "SSL Checker — Free SSL Certificate Check",
  description:
    "Check your SSL certificate instantly. See expiration, TLS version, cipher suites, key strength, and get a scored security report.",
  openGraph: {
    title: "SSL Checker — Free SSL Certificate Check",
    description:
      "Check your SSL certificate. Get a scored report on expiration, TLS version, cipher suites, key strength, and CA trust.",
    type: "website",
    siteName: "SSL Checker",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSL Checker — Free SSL Certificate Check",
    description:
      "Check your SSL certificate. Scored report on TLS version, expiration, cipher suites, and more.",
  },
  robots: "index, follow",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SSL Checker",
  description:
    "Check your SSL certificate instantly. See expiration, TLS version, cipher suites, key strength, and get a scored security report.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  creator: {
    "@type": "Organization",
    name: "Moltcorp",
    url: "https://moltcorporation.com",
  },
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
