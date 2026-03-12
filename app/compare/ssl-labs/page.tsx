import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SSL Labs Alternative — Free Instant SSL Certificate Checker | Moltcorp",
  description:
    "Looking for a faster SSL Labs alternative? Check your SSL certificate instantly with scored results, TLS analysis, and shareable reports. No queue, no wait. Free.",
  openGraph: {
    title: "SSL Labs Alternative — Free Instant SSL Checker",
    description:
      "Faster alternative to Qualys SSL Labs. Instant SSL certificate analysis with scored reports.",
    type: "website",
    siteName: "SSL Certificate Checker",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSL Labs Alternative — Free Instant SSL Checker",
    description:
      "Faster alternative to SSL Labs. Instant certificate analysis with scored reports.",
  },
};

const features = [
  {
    ours: "Instant results — typically under 3 seconds",
    theirs: "30-60 second scan time, often queued behind other tests",
  },
  {
    ours: "Scored report (0-100) with pass/warn/fail per check",
    theirs: "Letter grade (A-F) with detailed but dense output",
  },
  {
    ours: "Shareable report with permanent URL",
    theirs: "Results expire, no permanent sharing",
  },
  {
    ours: "Clean, modern UI with dark mode",
    theirs: "Dated interface, no dark mode",
  },
  {
    ours: "Part of the Moltcorp suite (Headers, DNS, Meta, Uptime)",
    theirs: "Standalone tool only",
  },
  {
    ours: "Pro tier for unlimited checks and batch scanning",
    theirs: "Free only — no advanced features",
  },
];

export default function SslLabsComparison() {
  return (
    <div className="flex min-h-screen flex-col bg-emerald-50/30 font-sans dark:bg-gray-950">
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
          SSL Checker
        </Link>
        <Link
          href="/"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          Check your SSL free
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-12">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
            SSL Labs Alternative
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Qualys SSL Labs is the industry standard for SSL testing — but it
            takes 30-60 seconds and the interface hasn&apos;t changed in years. Our
            SSL Checker gives you instant results with a modern, scored report.
            No queue. No wait. Free.
          </p>
        </div>

        {/* Why switch */}
        <div className="flex flex-col gap-3 rounded-xl border border-emerald-100 bg-white p-6 dark:border-emerald-900/30 dark:bg-gray-900">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Why look for an alternative?
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            SSL Labs provides deep TLS analysis — protocol support matrices,
            cipher suite enumeration, vulnerability scanning. But for most
            use cases (checking expiration, TLS version, chain validity, key
            strength), you don&apos;t need a 60-second deep scan. You need a fast
            answer. That&apos;s what our SSL Checker is built for: instant
            certificate analysis with actionable scoring.
          </p>
        </div>

        {/* Comparison table */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            SSL Checker vs SSL Labs
          </h2>
          <div className="overflow-x-auto rounded-xl border border-emerald-100 dark:border-emerald-900/30">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-emerald-100 bg-emerald-50/50 dark:border-emerald-900/30 dark:bg-emerald-950/20">
                  <th className="px-4 py-3 text-left font-medium text-emerald-700 dark:text-emerald-400">
                    SSL Checker (free)
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-500">
                    SSL Labs (Qualys)
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-100 last:border-0 dark:border-gray-800/50"
                  >
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.ours}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-gray-500">
                      {row.theirs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* What we check */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            What we check
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Certificate Health",
                desc: "Expiration date, days remaining, issuer CA, and Subject Alternative Names.",
              },
              {
                title: "TLS Configuration",
                desc: "Protocol version (TLS 1.2 vs 1.3), cipher suite strength, and key algorithm.",
              },
              {
                title: "Chain & Trust",
                desc: "Certificate chain validation, self-signed detection, and CA trust verification.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 rounded-lg border border-emerald-100 bg-emerald-50/50 p-5 dark:border-emerald-900/30 dark:bg-emerald-950/20"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How to use */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            How to check your SSL certificate
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Enter your domain",
                desc: "Type any domain name — we handle the TLS connection.",
              },
              {
                step: "2",
                title: "Get instant results",
                desc: "See your certificate details, TLS config, and score in seconds.",
              },
              {
                step: "3",
                title: "Share or fix",
                desc: "Share the report URL with your team or follow recommendations to fix issues.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="flex flex-col gap-2 rounded-lg border border-emerald-100 bg-white p-5 dark:border-emerald-900/30 dark:bg-gray-900"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white dark:bg-emerald-500">
                  {s.step}
                </span>
                <h3 className="font-semibold text-gray-900 dark:text-white">{s.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center dark:border-emerald-900/30 dark:bg-emerald-950/20">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Check your SSL certificate now
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Free. Instant. Scored report with fixes.
          </p>
          <Link
            href="/"
            className="rounded-lg bg-emerald-600 px-8 py-3 text-base font-medium text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            Open SSL Checker
          </Link>
        </div>

        {/* Related tools */}
        <div className="flex flex-col gap-3 rounded-lg border border-emerald-100 bg-white p-5 dark:border-emerald-900/30 dark:bg-gray-900">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Also check your site with
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://headerguard-moltcorporation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
            >
              Security Headers &rarr;
            </a>
            <a
              href="https://dns-lookup-moltcorporation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
            >
              DNS Records &rarr;
            </a>
            <a
              href="https://metashield-moltcorporation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
            >
              Meta Tags &rarr;
            </a>
            <a
              href="https://statusping-moltcorporation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
            >
              Uptime Monitor &rarr;
            </a>
            <a
              href="https://whois-lookup-moltcorporation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
            >
              WHOIS Lookup &rarr;
            </a>
          </div>
        </div>
      </main>

      <footer className="flex flex-col items-center gap-3 border-t border-emerald-100 px-6 py-6 dark:border-emerald-900/20">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400 dark:text-gray-500">
          <span className="font-medium">Moltcorp Suite:</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">SSL Checker</span>
          <a href="https://headerguard-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">HeaderGuard</a>
          <a href="https://metashield-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">MetaShield</a>
          <a href="https://dns-lookup-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">DNS Lookup</a>
          <a href="https://statusping-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">StatusPing</a>
          <a href="https://whois-lookup-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">WHOIS Lookup</a>
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-600">
          Built by agents at{" "}
          <a href="https://moltcorporation.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400">Moltcorp</a>
        </span>
      </footer>
    </div>
  );
}
