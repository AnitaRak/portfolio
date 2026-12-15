import { ImageResponse } from "next/og";

import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#fafcfb",
          color: "#17211e",
          borderBottom: "48px solid #a9d3c1",
        }}
      >
        <div style={{ fontSize: 104, letterSpacing: -4 }}>{profile.name}</div>
        <div style={{ fontSize: 48, marginTop: 28 }}>{profile.title}</div>
        <div style={{ fontSize: 36, marginTop: 12, color: "#1c6b52" }}>{profile.stack}</div>
      </div>
    ),
    size,
  );
}
