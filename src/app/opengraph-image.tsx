import { ImageResponse } from "next/og";
import { MARK_PATHS, MARK_VIEWBOX, WORD_PATH, WORD_VIEWBOX } from "@/components/brand/logo-paths";

export const alt = "SKYMIG: visa, immigration and travel consultancy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social image for every page: white logo on ink with a single sky rule. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0A0A0A",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <svg width={150} height={140} viewBox={MARK_VIEWBOX}>
          {MARK_PATHS.map((d) => (
            <path key={d.slice(0, 16)} d={d} fill="#FFFFFF" />
          ))}
        </svg>
        <svg width={440} height={72} viewBox={WORD_VIEWBOX}>
          <path d={WORD_PATH} fill="#FFFFFF" />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ width: 96, height: 6, background: "#4D8DFF" }} />
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Visit visas, group tours, immigration and study abroad.
        </div>
      </div>
    </div>,
    size,
  );
}
