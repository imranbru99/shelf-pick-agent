import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Shelf Pick files titles that share an exact tag, in title order.";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4efe4", color: "#1a1e27" }}>
        <div style={{ width: 72, height: "100%", display: "flex" }}>
          <div style={{ width: 24, height: "100%", background: "#9a3412" }} />
          <div style={{ width: 24, height: "100%", background: "#1b2a4a" }} />
          <div style={{ width: 24, height: "100%", background: "#3d5c45" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 64 }}>
          <div style={{ fontSize: 28, letterSpacing: 4, color: "#9a3412" }}>SHELF PICK</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, marginTop: 16, maxWidth: 860 }}>Exact tag. Title order.</div>
          <div style={{ fontSize: 28, marginTop: 18, maxWidth: 760 }}>
            Millrace Letters and The Ferry Bell of Southbend. Not Salt Pan Almanac.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
