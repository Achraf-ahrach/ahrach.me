import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/achraf-og.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#0b1020" }}>
        <div
          style={{
            position: "absolute",
            right: 55,
            top: 60,
            width: 560,
            height: 560,
            borderRadius: 280,
            background: "linear-gradient(160deg, #4b7dff, #1c3fb8)",
          }}
        />
        <div style={{ position: "absolute", left: 80, top: 250, display: "flex", flexDirection: "column", color: "#ffffff" }}>
          <div style={{ fontSize: 72, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 12 }}>{site.role}</div>
        </div>
        <img
          src={`data:image/png;base64,${portrait}`}
          alt=""
          width={590}
          height={529}
          style={{ position: "absolute", right: 40, bottom: 0 }}
        />
      </div>
    ),
    size,
  );
}
