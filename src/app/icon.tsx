import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 32, height: 32, display: "flex" }}>
        <div style={{ width: 10, height: 32, background: "#9a3412" }} />
        <div style={{ width: 12, height: 32, background: "#1b2a4a" }} />
        <div style={{ width: 10, height: 32, background: "#3d5c45" }} />
      </div>
    ),
    { ...size },
  );
}
