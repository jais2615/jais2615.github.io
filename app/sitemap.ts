import type {MetadataRoute} from "next";
import {projects,amazon} from "./content";
const origin = process.env.SITE_URL || "https://jais2615.github.io";
export const dynamic = "force-static";
export default function sitemap():MetadataRoute.Sitemap{
  return ["/","/research/","/projects/","/journal/","/about/",...[amazon,...projects].map(({slug})=>`/work/${slug}/`)].map(path=>({url:new URL(path,origin).href}));
}
