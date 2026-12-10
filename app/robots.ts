import type {MetadataRoute} from "next";
const origin = process.env.SITE_URL || "https://jais2615.github.io";
export const dynamic = "force-static";
export default function robots():MetadataRoute.Robots{
  return {rules:{userAgent:"*",allow:"/"},sitemap:new URL("/sitemap.xml",origin).href};
}
