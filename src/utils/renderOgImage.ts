import { fontData, experimental_getFontFileURL } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";

type OgImage = {
  url: URL;
  title: string;
  description?: string;
  footerStart: string;
  footerEnd: string;
};

// Satori cannot read CSS variables: these match the light theme in theme.css.
const paper = "#f7f5ee";
const ink = "#202822";
const quiet = "#4e5a52";
const line = "#cbcfc3";
const signal = "#9e391d";

export async function renderOgImage({
  url,
  title,
  description,
  footerStart,
  footerEnd,
}: OgImage): Promise<Response> {
  const fonts = await Promise.all(
    ([400, 600] as const).map(async weight => {
      const path = getFontPathByWeight(
        fontData["--font-ibm-plex-sans"],
        weight
      );
      if (path === undefined) throw new Error("Cannot find the font path.");
      const response = await fetch(experimental_getFontFileURL(path, url));
      return {
        name: "IBM Plex Sans",
        data: await response.arrayBuffer(),
        weight,
        style: "normal" as const,
      };
    })
  );

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px 56px",
          background: paper,
          color: ink,
          fontFamily: "IBM Plex Sans",
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", flexDirection: "column" },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      width: 26,
                      height: 26,
                      marginLeft: 6,
                      marginBottom: 44,
                      transform: "rotate(45deg)",
                      border: `6px solid ${paper}`,
                      outline: `2px solid ${signal}`,
                      background: signal,
                    },
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      maxHeight: 316,
                      paddingBottom: 16,
                      overflow: "hidden",
                      fontSize: 68,
                      fontWeight: 600,
                      letterSpacing: "-0.045em",
                      lineHeight: 1.08,
                    },
                    children: title,
                  },
                },
                ...(description
                  ? [
                      {
                        type: "div",
                        props: {
                          style: { marginTop: 24, color: quiet, fontSize: 32 },
                          children: description,
                        },
                      },
                    ]
                  : []),
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                justifyContent: "space-between",
                paddingTop: 28,
                borderTop: `2px solid ${line}`,
                fontSize: 28,
              },
              children: [
                {
                  type: "span",
                  props: { style: { fontWeight: 600 }, children: footerStart },
                },
                {
                  type: "span",
                  props: { style: { color: quiet }, children: footerEnd },
                },
              ],
            },
          },
        ],
      },
    },
    { width: 1200, height: 630, embedFont: true, fonts }
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
