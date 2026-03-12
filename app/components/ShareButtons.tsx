"use client";

import { useState } from "react";

export function ShareButtons({
  grade,
  score,
  domain,
  reportUrl,
}: {
  grade: string;
  score: number;
  domain: string;
  reportUrl: string;
}) {
  const [copied, setCopied] = useState(false);

  const tweetText = `${domain} scored ${grade} (${score}/100) on SSL Checker! Check your domain's SSL certificate:`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(reportUrl)}`;

  async function copyLink() {
    await navigator.clipboard.writeText(reportUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-white/60 px-5 py-4 backdrop-blur-sm dark:border-emerald-900/30 dark:bg-gray-900/60">
      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
        Share this report
      </span>
      <div className="flex gap-2">
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-current"
            aria-hidden="true"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Share on X
        </a>
        <button
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-800 dark:text-gray-300 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-none stroke-current"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          {copied ? "Copied!" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
