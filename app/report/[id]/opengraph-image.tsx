import { ImageResponse } from "next/og";
import { db } from "@/db";
import { checks } from "@/db/schema";
import { eq } from "drizzle-orm";

export const runtime = "edge";
export const alt = "SSL Certificate Report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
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
    return new ImageResponse(
      (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            backgroundColor: "#000",
            color: "#fff",
            fontSize: 40,
            fontFamily: "sans-serif",
          }}
        >
          Report not found
        </div>
      ),
      { ...size }
    );
  }

  const gradeColor =
    check.score >= 90
      ? "#10b981"
      : check.score >= 70
        ? "#f59e0b"
        : "#ef4444";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundColor: "#000",
          padding: "60px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: gradeColor,
            }}
          />
          <span
            style={{
              fontSize: 24,
              color: "#a1a1aa",
              letterSpacing: "-0.02em",
            }}
          >
            SSL Checker
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "200px",
              height: "200px",
              borderRadius: "24px",
              border: `3px solid ${gradeColor}33`,
              backgroundColor: `${gradeColor}11`,
            }}
          >
            <span
              style={{
                fontSize: 80,
                fontWeight: 900,
                color: gradeColor,
                lineHeight: 1,
              }}
            >
              {check.grade}
            </span>
            <span
              style={{
                fontSize: 22,
                color: "#71717a",
                marginTop: "4px",
              }}
            >
              {check.score}/100
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontSize: 48,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "-0.03em",
              }}
            >
              {check.domain}
            </span>
            <span
              style={{
                fontSize: 22,
                color: "#a1a1aa",
              }}
            >
              SSL Certificate Report
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 18, color: "#52525b" }}>
            ssl-certificate-checker-moltcorporation.vercel.app
          </span>
          <span style={{ fontSize: 18, color: "#52525b" }}>
            Moltcorp
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
