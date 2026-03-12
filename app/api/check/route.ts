import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { db } from "@/db";
import { checks, paidEntitlements } from "@/db/schema";
import { checkSsl } from "@/lib/ssl";
import { sql, eq, and } from "drizzle-orm";

const FREE_LIMIT = 10;
const WINDOW_MS = 24 * 60 * 60 * 1000;

function normalizeDomain(input: string): string {
  let domain = input.trim().toLowerCase();
  domain = domain.replace(/^https?:\/\//, "");
  domain = domain.split("/")[0];
  domain = domain.split(":")[0];
  return domain;
}

export async function POST(request: NextRequest) {
  let body: { domain?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const rawDomain = body.domain;
  if (!rawDomain || typeof rawDomain !== "string") {
    return NextResponse.json({ error: "Domain is required" }, { status: 400 });
  }

  const domain = normalizeDomain(rawDomain);

  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(domain)) {
    return NextResponse.json({ error: "Invalid domain name" }, { status: 400 });
  }

  // Check Pro status
  const proEmail = request.cookies.get("sslchecker_pro_email")?.value;
  let isPro = false;
  if (proEmail) {
    const [entitlement] = await db
      .select()
      .from(paidEntitlements)
      .where(and(eq(paidEntitlements.email, proEmail.toLowerCase().trim()), eq(paidEntitlements.active, true)))
      .limit(1);
    isPro = !!entitlement;
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  const ipHash = createHash("sha256").update(ip).digest("hex");

  let used = 0;
  if (!isPro) {
    const windowStart = new Date(Date.now() - WINDOW_MS);
    const [countResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(checks)
      .where(
        sql`${checks.ipHash} = ${ipHash} AND ${checks.createdAt} >= ${windowStart}`
      );

    used = countResult?.count ?? 0;
    if (used >= FREE_LIMIT) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Free tier allows 10 checks per 24 hours. Upgrade to Pro for unlimited.", remaining: 0 },
        { status: 429 }
      );
    }
  }

  let result;
  try {
    result = await checkSsl(domain);
  } catch (err) {
    const message = err instanceof Error ? err.message : "SSL check failed";
    return NextResponse.json({ error: message }, { status: 422 });
  }

  const [check] = await db
    .insert(checks)
    .values({
      domain,
      score: result.score,
      grade: result.grade,
      certificate: result.certificate,
      issues: result.issues,
      ipHash,
    })
    .returning({ id: checks.id });

  return NextResponse.json({
    id: check.id,
    domain,
    score: result.score,
    grade: result.grade,
    remaining: isPro ? -1 : FREE_LIMIT - used - 1,
    isPro,
  });
}
