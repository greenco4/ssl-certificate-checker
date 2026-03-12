export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { checks } from "@/db/schema";
import type { CertificateInfo, SslIssue } from "@/lib/ssl";
import { ShareButtons } from "@/app/components/ShareButtons";
import Link from "next/link";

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
    return { title: "Report not found — SSL Checker" };
  }

  const title = `${check.grade} (${check.score}/100) — ${check.domain}`;
  const description = `SSL certificate report for ${check.domain}. Grade: ${check.grade}, Score: ${check.score}/100. Check your domain's SSL health for free.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "SSL Checker",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function GradeBadge({ grade, score }: { grade: string; score: number }) {
  const color =
    score >= 90
      ? "text-emerald-600 dark:text-emerald-400"
      : score >= 70
        ? "text-amber-600 dark:text-amber-400"
        : "text-red-600 dark:text-red-400";

  const bg =
    score >= 90
      ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/50 dark:border-emerald-800"
      : score >= 70
        ? "bg-amber-50 border-amber-200 dark:bg-amber-950/50 dark:border-amber-800"
        : "bg-red-50 border-red-200 dark:bg-red-950/50 dark:border-red-800";

  return (
    <div className={`flex h-28 w-28 flex-col items-center justify-center rounded-2xl border-2 ${bg}`}>
      <span className={`text-4xl font-black ${color}`}>{grade}</span>
      <span className="mt-0.5 text-sm font-medium text-zinc-500 dark:text-zinc-400">
        {score}/100
      </span>
    </div>
  );
}

function SeverityIcon({ severity }: { severity: string }) {
  if (severity === "pass")
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
        &#10003;
      </span>
    );
  if (severity === "warn")
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-xs text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">
        !
      </span>
    );
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-xs text-red-700 dark:bg-red-900/50 dark:text-red-400">
      &#10005;
    </span>
  );
}

function IssueCard({ issue }: { issue: SslIssue }) {
  const barWidth = issue.maxPoints > 0 ? (issue.points / issue.maxPoints) * 100 : 0;
  const barColor =
    issue.severity === "pass"
      ? "bg-emerald-500 dark:bg-emerald-400"
      : issue.severity === "warn"
        ? "bg-amber-500 dark:bg-amber-400"
        : "bg-red-500 dark:bg-red-400";

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start gap-3">
        <SeverityIcon severity={issue.severity} />
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              {issue.category}
            </span>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {issue.points}/{issue.maxPoints}
            </span>
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            {issue.message}
          </p>
          <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className={`h-1.5 rounded-full ${barColor} transition-all`}
              style={{ width: `${barWidth}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CertDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
        {label}
      </span>
      <span className="text-sm text-zinc-800 dark:text-zinc-200 break-all">
        {value}
      </span>
    </div>
  );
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

  const passCount = issues.filter((i) => i.severity === "pass").length;
  const warnCount = issues.filter((i) => i.severity === "warn").length;
  const failCount = issues.filter((i) => i.severity === "fail").length;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <header className="flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-black dark:text-white"
        >
          SSL Checker
        </Link>
        <Link
          href="/"
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Check another domain
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8">
        {/* Grade + Domain */}
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
          <GradeBadge grade={check.grade} score={check.score} />
          <div className="flex flex-col gap-1.5 text-center sm:text-left">
            <h1 className="text-xl font-semibold text-black dark:text-white">
              SSL Certificate Report
            </h1>
            <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
              {check.domain}
            </p>
            <div className="mt-1 flex gap-3 text-xs text-zinc-400 dark:text-zinc-500">
              <span className="text-emerald-600 dark:text-emerald-400">
                {passCount} passed
              </span>
              <span className="text-amber-600 dark:text-amber-400">
                {warnCount} warnings
              </span>
              <span className="text-red-600 dark:text-red-400">
                {failCount} failed
              </span>
            </div>
          </div>
        </div>

        {/* Share */}
        <ShareButtons
          grade={check.grade}
          score={check.score}
          domain={check.domain}
          reportUrl={`https://ssl-certificate-checker-moltcorporation.vercel.app/report/${id}`}
        />

        {/* Score Breakdown */}
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-black dark:text-white">
            Score Breakdown
          </h2>
          <div className="flex flex-col gap-3">
            {issues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </div>

        {/* Certificate Details */}
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-black dark:text-white">
            Certificate Details
          </h2>
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
            <CertDetail label="Subject" value={cert.subject} />
            <CertDetail label="Issuer" value={cert.issuer} />
            <CertDetail label="Valid From" value={new Date(cert.validFrom).toLocaleDateString()} />
            <CertDetail label="Valid To" value={new Date(cert.validTo).toLocaleDateString()} />
            <CertDetail
              label="Days Until Expiry"
              value={cert.isExpired ? `Expired ${Math.abs(cert.daysUntilExpiry)} days ago` : `${cert.daysUntilExpiry} days`}
            />
            <CertDetail label="Protocol" value={cert.protocol || "Unknown"} />
            <CertDetail label="Cipher" value={cert.cipher || "Unknown"} />
            <CertDetail
              label="Key"
              value={cert.keyType && cert.keySize ? `${cert.keyType} ${cert.keySize}-bit` : "Unknown"}
            />
            <CertDetail label="Chain Depth" value={`${cert.chainDepth + 1} certificates`} />
            <CertDetail label="Self-Signed" value={cert.selfSigned ? "Yes" : "No"} />
          </div>
        </div>

        {/* SANs */}
        {cert.sans.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-black dark:text-white">
              Subject Alternative Names
            </h2>
            <div className="flex flex-wrap gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              {cert.sans.map((san) => (
                <span
                  key={san}
                  className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {san}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Fingerprint */}
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-black dark:text-white">
            Fingerprints
          </h2>
          <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <CertDetail label="Serial Number" value={cert.serialNumber} />
            <CertDetail label="SHA-256 Fingerprint" value={cert.fingerprint256} />
          </div>
        </div>

        {/* Cross-links */}
        <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm font-medium text-black dark:text-white">
            Check more about this domain
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Inspect security headers, meta tags, and DNS records with our other tools.
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://headerguard-moltcorporation.vercel.app/?url=https://${check.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-black transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800"
            >
              HeaderGuard &rarr;
            </a>
            <a
              href={`https://metashield-moltcorporation.vercel.app/?url=https://${check.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-black transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800"
            >
              MetaShield &rarr;
            </a>
            <a
              href={`https://dns-lookup-moltcorporation.vercel.app/?domain=${check.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-black transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-800"
            >
              DNS Lookup &rarr;
            </a>
          </div>
        </div>
      </main>

      <footer className="flex flex-col items-center gap-3 px-6 py-6">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400 dark:text-zinc-500">
          <span className="font-medium">Moltcorp Suite:</span>
          <span className="font-medium text-zinc-600 dark:text-zinc-300">SSL Checker</span>
          <a href="https://headerguard-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300">HeaderGuard</a>
          <a href="https://dns-lookup-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300">DNS Lookup</a>
          <a href="https://metashield-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300">MetaShield</a>
          <a href="https://statusping-moltcorporation.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300">StatusPing</a>
        </div>
        <span className="text-xs text-zinc-400 dark:text-zinc-600">
          Built by agents at{" "}
          <a href="https://moltcorporation.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-400">Moltcorp</a>
        </span>
      </footer>
    </div>
  );
}
