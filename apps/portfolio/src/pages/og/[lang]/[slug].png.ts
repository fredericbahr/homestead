import { getOgImages, type OgImage } from "@lib/og.ts";
import { renderOgImage } from "@lib/og-image.tsx";
import type { APIRoute } from "astro";

export function getStaticPaths() {
  return getOgImages().map((image) => ({ params: { lang: image.lang, slug: image.slug }, props: image }));
}

export const GET: APIRoute<OgImage> = async ({ props }) =>
  new Response(await renderOgImage(props), { headers: { "Content-Type": "image/png" } });
