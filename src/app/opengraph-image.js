import { ImageResponse } from "next/og";

export const alt = "SkillSwap: pay when the work is right";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const steps = ["Post", "Hire", "Deliver", "Approve"];
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#172554", color: "white", padding: 72 }}>
      <div style={{ fontSize: 36, display: "flex" }}>SkillSwap</div>
      <div style={{ fontSize: 88, lineHeight: 1.05, display: "flex", maxWidth: 950 }}>Small tasks. Paid when the work is right.</div>
      <div style={{ display: "flex", gap: 20 }}>
        {steps.map((step, index) => (
          <div key={step} style={{ display: "flex", fontSize: 30, padding: "14px 30px", borderRadius: 14, background: index === 3 ? "#c2412d" : "#26386f" }}>{step}</div>
        ))}
      </div>
    </div>,
    size,
  );
}
