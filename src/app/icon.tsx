import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

/** The three bars from the header, one per project. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", gap: 5, padding: "5px 3px" }}>
        {["#e79a6c", "#a679d8", "#38a9b8"].map((colour) => (
          <div key={colour} style={{ flex: 1, borderRadius: 4, background: colour }} />
        ))}
      </div>
    ),
    size,
  );
}
