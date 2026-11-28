import { ImageResponse } from "next/og";
export const alt = "Funngro: earn online as a teen in India, paid in UPI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#080b09", color: "#f1f3ea", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
        <div style={{ fontSize: 40, fontWeight: 800, display: "flex", alignItems: "center", gap: 12 }}>funngro<span style={{ width: 14, height: 14, borderRadius: 14, background: "#c6f432" }} /></div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>
          <span>Get paid to be</span>
          <span style={{ color: "#080b09", background: "#c6f432", padding: "0 20px", marginTop: 12, alignSelf: "flex-start" }}>yourself.</span>
        </div>
        <div style={{ fontSize: 30, color: "#8b988f" }}>Brand campaigns for teens in India. Paid in UPI, from ₹1K to ₹15K+ a month.</div>
      </div>
    ),
    size
  );
}
