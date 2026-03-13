export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { checks } from "@/db/schema";
import type { CertificateInfo, SslIssue } from "@/lib/ssl";
import { ShareButtons } from "@/app/components/ShareButtons";
import Link from "next/link";

function LockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="16" y="28" width="32" height="28" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2" />
      <path d="M22 28V20a10 10 0 0120 0v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="42" r="4" fill="currentColor" />
      <path d="M32 46v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function StatusIcon({ status }: { status: "pass" | "warn" | "fail" }) {
  if (status === "pass") {
    return (
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
        <svg viewBox="0 0 16 16" className="h-3 w-3 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8.5l3.5 3.5 6.5-7" />
        </svg>
      </div>
    );
  }
  if (status === "warn") {
    return (
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50">
        <svg viewBox="0 0 16 16" className="h-3 w-3 text-amber-600 dark:text-amber-400" fill="currentColor">
          <path d="M8 4v5M8 11v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }
  return (
    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/50">
      <svg viewBox="0 0 16 16" className="h-3 w-3 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
    </div>
  );
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80
      ? "text-emerald-700 bg-emerald-50 ring-emerald-300 shadow-emerald-200/50 dark:text-emerald-300 dark:bg-emerald-950 dark:ring-emerald-700 dark:shadow-emerald-900/50"
      : score >= 50
        ? "text-amber-700 bg-amber-50 ring-amber-300 shadow-amber-200/50 dark:text-amber-300 dark:bg-amber-950 dark:ring-amber-700 dark:shadow-amber-900/50"
        : "text-red-700 bg-red-50 ring-red-300 shadow-red-200/50 dark:text-red-300 dark:bg-red-950 dark:ring-red-700 dark:shadow-red-900/50";

  const label = score >= 80 ? "Secure" : score >= 50 ? "Needs Work" : "At Risk";
  const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "F";

  return (
    <div className={`relative flex flex-col items-center gap-1 rounded-2xl px-8 py-6 ring-2 shadow-lg ${color}`}>
      <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-black ring-2 ring-current shadow-md dark:bg-gray-900">{grade}</span>
      <span className="text-5xl font-extrabold tabular-nums">{score}</span>
      <span className="text-sm font-semibold">/100</span>
      <span className="mt-1 text-xs font-medium uppercase tracking-wider opacity-70">{label}</span>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const [check] = await db
    .select()
    .from(checks)
    .where(eq(checks.id, id))
    .limit(1);

  if (!check) {
    return { title: "Check not found — SSL Checker" };
  }

  const cert = check.certificate as unknown as CertificateInfo;
  const title = `SSL Report: ${check.domain} — ${check.score}/100`;
  const description = `SSL certificate check for ${check.domain}. Score: ${check.score}/100. TLS ${cert.protocol}, expires in ${cert.daysUntilExpiry} days. Issued by ${cert.issuer}.`;

  return {
    title,
    description,
    openGraph: { title, description, type: "website", siteName: "SSL Checker" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [check] = await db
    .select()
    .from(checks)
    .where(eq(checks.id, id))
    .limit(1);

  if (!check) {
    notFound();
  }

  const cert = check.certificate as unknown as CertificateInfo;
  const issues = check.issues as unknown as SslIssue[];

  return (
    <div className="flex min-h-screen flex-col bg-emerald-50/30 font-sans dark:bg-gray-950">
      <header className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <LockIcon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            SSL Checker
          </span>
        </Link>
        <Link
          href="/"
          className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-700 dark:bg-emerald-500 dark:shadow-emerald-950/50 dark:hover:bg-emerald-400"
        >
          Check another domain
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
        {/* Domain + Score */}
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-emerald-100 bg-white/60 px-6 py-10 backdrop-blur-sm sm:flex-row sm:justify-between sm:px-10 dark:border-emerald-900/30 dark:bg-gray-900/60">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
              {check.domain}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Grade: {check.grade}
            </p>
          </div>
          <ScoreBadge score={check.score} />
        </div>

        {/* Share */}
        <ShareButtons
          grade={check.grade}
          score={check.score}
          domain={check.domain}
          reportUrl={`https://ssl-certificate-checker-moltcorporation.vercel.app/report/${id}`}
        />

        {/* Certificate Details */}
        <div className="rounded-2xl border border-emerald-100 bg-white/60 shadow-sm shadow-emerald-100/50 backdrop-blur-sm transition-shadow duration-200 hover:shadow-md hover:shadow-emerald-200/30 dark:border-emerald-900/30 dark:bg-gray-900/60 dark:shadow-emerald-900/20 dark:hover:shadow-emerald-800/20">
          <div className="border-b border-emerald-100 px-6 py-4 dark:border-emerald-900/30">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Certificate Details
            </h2>
          </div>
          <div className="grid gap-px bg-emerald-100 sm:grid-cols-2 dark:bg-emerald-900/30">
            {[
              { label: "Subject", value: cert.subject || "—" },
              { label: "Issuer", value: cert.issuer || "—" },
              { label: "Valid From", value: new Date(cert.validFrom).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) },
              { label: "Valid To", value: new Date(cert.validTo).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) },
              { label: "Protocol", value: cert.protocol },
              { label: "Cipher", value: cert.cipher },
              { label: "Key Size", value: cert.keySize ? `${cert.keySize}-bit` : "Not reported" },
              { label: "Self-Signed", value: cert.selfSigned ? "Yes" : "No" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1 bg-white/80 px-6 py-4 transition-colors duration-150 hover:bg-emerald-50/50 dark:bg-gray-900/80 dark:hover:bg-emerald-950/20">
                <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Expiration Bar */}
        <div className="rounded-2xl border border-emerald-100 bg-white/60 px-6 py-5 backdrop-blur-sm dark:border-emerald-900/30 dark:bg-gray-900/60">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-900 dark:text-white">
              Days Until Expiry
            </span>
            <span className={`rounded-full px-3 py-0.5 text-sm font-bold tabular-nums ${
              cert.isExpired
                ? "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
                : cert.daysUntilExpiry < 30
                  ? "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                  : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
            }`}>
              {cert.isExpired ? "Expired" : `${cert.daysUntilExpiry} days`}
            </span>
          </div>
          {!cert.isExpired && (
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900/50">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all dark:from-emerald-400 dark:to-emerald-500"
                style={{ width: `${Math.min(100, (cert.daysUntilExpiry / 365) * 100)}%` }}
              />
            </div>
          )}
        </div>

        {/* Scoring Breakdown */}
        <div className="rounded-2xl border border-emerald-100 bg-white/60 shadow-sm shadow-emerald-100/50 backdrop-blur-sm transition-shadow duration-200 hover:shadow-md hover:shadow-emerald-200/30 dark:border-emerald-900/30 dark:bg-gray-900/60 dark:shadow-emerald-900/20 dark:hover:shadow-emerald-800/20">
          <div className="border-b border-emerald-100 px-6 py-4 dark:border-emerald-900/30">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Scoring Breakdown
            </h2>
          </div>
          <div className="flex flex-col divide-y divide-emerald-100 dark:divide-emerald-900/30">
            {issues.map((item, index) => (
              <div key={item.id} className="flex flex-col gap-3 px-6 py-5 transition-colors duration-150 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/10" style={{ animationDelay: `${index * 80}ms` }}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <StatusIcon status={item.severity} />
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {item.category}
                    </span>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                    item.severity === "pass"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                      : item.severity === "warn"
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
                  }`}>
                    {item.points}/{item.maxPoints}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-1.5 overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900/50">
                    <div
                      className={`h-full rounded-full transition-all ${
                        item.severity === "pass"
                          ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
                          : item.severity === "warn"
                            ? "bg-gradient-to-r from-amber-400 to-amber-500"
                            : "bg-gradient-to-r from-red-400 to-red-500"
                      }`}
                      style={{ width: `${(item.points / item.maxPoints) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SANs */}
        {cert.sans.length > 0 && (
          <div className="rounded-2xl border border-emerald-100 bg-white/60 shadow-sm shadow-emerald-100/50 backdrop-blur-sm transition-shadow duration-200 hover:shadow-md hover:shadow-emerald-200/30 dark:border-emerald-900/30 dark:bg-gray-900/60 dark:shadow-emerald-900/20 dark:hover:shadow-emerald-800/20">
            <div className="border-b border-emerald-100 px-6 py-4 dark:border-emerald-900/30">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Subject Alternative Names ({cert.sans.length})
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 px-6 py-4">
              {cert.sans.map((san) => (
                <span
                  key={san}
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                >
                  {san}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Fingerprint */}
        <div className="rounded-2xl border border-emerald-100 bg-white/60 px-6 py-5 backdrop-blur-sm dark:border-emerald-900/30 dark:bg-gray-900/60">
          <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
            SHA-256 Fingerprint
          </span>
          <p className="mt-1 break-all font-mono text-xs text-gray-600 dark:text-gray-400">
            {cert.fingerprint256}
          </p>
          <span className="mt-3 block text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Serial Number
          </span>
          <p className="mt-1 break-all font-mono text-xs text-gray-600 dark:text-gray-400">
            {cert.serialNumber}
          </p>
        </div>

        {/* Cross-links */}
        <div className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-white/60 p-5 backdrop-blur-sm dark:border-emerald-900/30 dark:bg-gray-900/60">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            Also check this domain
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://headerguard-moltcorporation.vercel.app/?url=https://${encodeURIComponent(check.domain)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-gray-900 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800 dark:text-white dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30"
            >
              Security headers (HeaderGuard) &rarr;
            </a>
            <a
              href={`https://metashield-moltcorporation.vercel.app/?url=https://${encodeURIComponent(check.domain)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-gray-900 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800 dark:text-white dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30"
            >
              Meta tags (MetaShield) &rarr;
            </a>
            <a
              href={`https://dns-lookup-moltcorporation.vercel.app/?domain=${encodeURIComponent(check.domain)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-gray-900 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800 dark:text-white dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30"
            >
              DNS records (DNS Lookup) &rarr;
            </a>
            <a
              href="https://statusping-moltcorporation.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-gray-900 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800 dark:text-white dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30"
            >
              Uptime monitor (StatusPing) &rarr;
            </a>
            <a
              href={`https://whois-lookup-moltcorporation.vercel.app/?domain=${encodeURIComponent(check.domain)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-gray-900 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800 dark:text-white dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30"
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
