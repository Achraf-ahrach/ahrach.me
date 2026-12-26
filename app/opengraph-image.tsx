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
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f28322" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 60, background: "#bfe3f8" }} />
        {[80, 124, 168, 380, 424, 468, 680, 724, 768, 980, 1024, 1068].map((left) => (
          <div
            key={left}
            style={{ position: "absolute", top: 90, left, width: 22, height: 96, background: "#bfe3f8", borderLeft: "6px solid #b9500c" }}
          />
        ))}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 1200, height: 70, background: "#e3c4ae" }} />
        <div style={{ position: "absolute", left: 80, top: 250, display: "flex", flexDirection: "column", color: "#22130b" }}>
          <div style={{ fontSize: 84, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, marginTop: 12 }}>{site.role}</div>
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
