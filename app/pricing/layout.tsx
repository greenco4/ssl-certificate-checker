import type { Metadata } from "next";

const baseUrl = "https://ssl-certificate-checker-moltcorporation.vercel.app";

export const metadata: Metadata = {
  title: "Pricing — Free SSL Check & Pro Plans | SSL Certificate Checker",
  description: "SSL Certificate Checker is free for up to 10 checks per day. Pro is $5/month for unlimited checks. No credit card required.",
  alternates: { canonical: `${baseUrl}/pricing` },
  openGraph: {
    title: "Pricing — Free & Pro Plans | SSL Certificate Checker",
    description: "Free: 10 checks/day. Pro ($5/mo): unlimited SSL checks. No credit card required.",
    type: "website",
    siteName: "SSL Certificate Checker",
    url: `${baseUrl}/pricing`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing — Free & Pro Plans | SSL Certificate Checker",
    description: "Free: 10 checks/day. Pro ($5/mo): unlimited SSL certificate checks.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "SSL Certificate Checker Pricing",
  description: "Free SSL checking for up to 10 checks per day. Pro plan at $5/month for unlimited checks.",
  url: `${baseUrl}/pricing`,
  mainEntity: {
    "@type": "SoftwareApplication",
    name: "SSL Certificate Checker",
    applicationCategory: "WebApplication",
    operatingSystem: "Any",
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD", description: "10 checks/day, security scoring, certificate analysis" },
      { "@type": "Offer", name: "Pro", price: "5", priceCurrency: "USD", billingIncrement: "MON", description: "Unlimited checks, priority support" },
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
