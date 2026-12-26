import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/portrait-og.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff" }}>
        <div style={{ position: "absolute", left: 80, top: 250, display: "flex", flexDirection: "column", color: "#171717" }}>
          <div style={{ fontSize: 72, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 12 }}>{site.role}</div>
        </div>
        <img
          src={`data:image/jpeg;base64,${portrait}`}
          alt=""
          width={580}
          height={630}
          style={{ position: "absolute", right: 0, top: 0 }}
        />
      </div>
    ),
    size,
  );
}
