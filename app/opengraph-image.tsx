import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteTitle } from "@/lib/site";

export const alt = siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"), "base64");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#0a0b10",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <img
          src={`data:image/png;base64,${logo}`}
          alt=""
          width={96}
          height={96}
          style={{ borderRadius: 16 }}
        />
        <div style={{ fontSize: 60 }}>CodePact</div>
      </div>
      <div style={{ marginTop: 56, fontSize: 68, lineHeight: 1.2 }}>
        Software escalável para negócios ambiciosos
      </div>
    </div>,
    size,
  );
}
