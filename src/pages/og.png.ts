import type { APIRoute } from "astro";
import { renderOgImage } from "@/utils/renderOgImage";
import config from "@/config";

export const GET: APIRoute = ({ url }) =>
  renderOgImage({
    url,
    title: config.site.author,
    description: config.site.description,
    footerStart: config.site.title,
    footerEnd: new URL(config.site.url).hostname,
  });
