"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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

export default function Home() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isRateLimited, setIsRateLimited] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsRateLimited(false);

    const cleanDomain = domain.trim();
    if (!cleanDomain) return;

    setLoading(true);

    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: cleanDomain }),
      });

      if (res.status === 429) {
        setIsRateLimited(true);
        setLoading(false);
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Something went wrong. Try again.");
      }

      const data = await res.json();
      router.push(`/report/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-emerald-50/30 font-sans dark:bg-gray-950">
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <LockIcon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            SSL Checker
          </span>
        </div>
        <a
          href="https://moltcorporation.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-500 transition-colors hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400"
        >
          by Moltcorp
        </a>
      </header>

      <main className="flex flex-1 flex-col items-center px-4 pb-16 pt-16">
        <div className="flex w-full max-w-2xl flex-col items-center gap-8 rounded-2xl border border-emerald-100 bg-white/60 px-6 py-16 text-center shadow-lg shadow-emerald-100/50 backdrop-blur-sm sm:px-12 dark:border-emerald-900/30 dark:bg-gray-900/60 dark:shadow-emerald-900/20">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse rounded-full bg-emerald-400/20 blur-xl" />
            <LockIcon className="relative h-16 w-16 text-emerald-600 dark:text-emerald-400" />
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              Free SSL Certificate
              <span className="block text-emerald-600 dark:text-emerald-400">Checker</span>
            </h1>
            <p className="mx-auto max-w-md text-lg text-gray-600 dark:text-gray-400">
              Check your SSL certificate instantly. See expiration, TLS version,
              cipher suites, key strength, and get a scored security report.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-2 flex w-full max-w-lg flex-col gap-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="example.com"
                disabled={loading}
                className="flex-1 rounded-xl border border-emerald-200 bg-white px-4 py-3.5 text-base text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 disabled:opacity-50 dark:border-emerald-800 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:border-emerald-500 dark:focus:ring-emerald-900/50"
              />
              <button
                type="submit"
                disabled={loading || !domain.trim()}
                className="rounded-xl bg-emerald-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-700 hover:shadow-emerald-300 disabled:opacity-50 disabled:shadow-none dark:bg-emerald-500 dark:shadow-emerald-950/50 dark:hover:bg-emerald-400"
              >
                {loading ? "Checking..." : "Check"}
              </button>
            </div>

            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
          </form>

          {isRateLimited && (
            <div className="mt-4 w-full max-w-lg rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center shadow-md shadow-emerald-100/50 dark:border-emerald-800 dark:bg-emerald-950/50 dark:shadow-emerald-900/30">
              <p className="text-base font-semibold text-gray-900 dark:text-white">
                You&apos;ve used all your free scans for today.
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Upgrade to Pro for unlimited scans.
              </p>
              <a
                href="/pricing"
                className="mt-4 inline-block rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition-all hover:bg-emerald-700 hover:shadow-emerald-300 dark:bg-emerald-500 dark:shadow-emerald-950/50 dark:hover:bg-emerald-400"
              >
                View Pro Plans
              </a>
            </div>
          )}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-600 dark:border-emerald-800 dark:border-t-emerald-400" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Connecting to server...
              </p>
            </div>
          )}
        </div>

        {!loading && (
          <>
            <div className="mt-12 flex flex-wrap justify-center gap-2">
              {["Expiration", "TLS Version", "Cipher Suite", "Key Strength", "CA Trust", "SANs"].map(
                (h) => (
                  <span
                    key={h}
                    className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 transition-all duration-200 hover:bg-emerald-100 hover:shadow-sm hover:shadow-emerald-200/50 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-900"
                  >
                    {h}
                  </span>
                )
              )}
            </div>

            <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-6 sm:grid-cols-3">
              {[
                { step: "1", title: "Enter your domain", desc: "Type any domain — we handle the connection." },
                { step: "2", title: "We inspect the certificate", desc: "We connect over HTTPS and analyze the TLS handshake and certificate chain." },
                { step: "3", title: "Get your scored report", desc: "See your score out of 100 with details on expiration, TLS, cipher, and more." },
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/50 p-5 text-center shadow-sm shadow-emerald-100 transition-all duration-200 hover:scale-[1.03] hover:shadow-md hover:shadow-emerald-200/50 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:shadow-emerald-900/20 dark:hover:shadow-emerald-800/30">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white dark:bg-emerald-500">{s.step}</span>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{s.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 flex w-full max-w-2xl flex-col gap-10">
              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  What is an SSL certificate?
                </h2>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  An SSL/TLS certificate encrypts the connection between your
                  visitors&apos; browsers and your server. It ensures data like passwords,
                  credit cards, and personal information can&apos;t be intercepted.
                  The padlock icon in the browser address bar indicates a valid
                  SSL certificate is in use.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Why check your SSL certificate?
                </h2>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Expired or misconfigured certificates cause browser warnings that
                  scare away visitors. Weak TLS versions or cipher suites leave
                  connections vulnerable. Self-signed certificates aren&apos;t trusted
                  by browsers. Regular checks ensure your encryption stays strong
                  and your certificate renews before it expires.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  What does this tool check?
                </h2>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  We connect to your server over HTTPS and inspect the SSL/TLS
                  handshake. We check <strong className="text-gray-900 dark:text-white">certificate expiration</strong> (days
                  remaining), <strong className="text-gray-900 dark:text-white">TLS protocol version</strong> (1.2 vs 1.3),{" "}
                  <strong className="text-gray-900 dark:text-white">certificate authority</strong> (trusted CA vs self-signed),{" "}
                  <strong className="text-gray-900 dark:text-white">key strength</strong> (RSA/ECDSA bit size), and{" "}
                  <strong className="text-gray-900 dark:text-white">Subject Alternative Names</strong>. You get a score out of
                  100 and specific recommendations.
                </p>
              </div>
            </div>
          </>
        )}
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
