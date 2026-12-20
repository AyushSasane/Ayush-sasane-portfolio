import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name}, freelance app developer in ${site.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f6f3ee", padding: 72, color: "#111" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#ff5a1f" }} />
          Available for new projects · {site.city}, {site.country}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 0.9 }}>{site.name.toUpperCase()}</div>
          <div style={{ fontSize: 40, marginTop: 28, maxWidth: 980, lineHeight: 1.2 }}>Mobile and web apps for businesses: customer app, admin panel and backend.</div>
        </div>
      </div>
    ),
    size,
  );
}
