import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes = [
  "",
  "/layanan",
  "/paket",
  "/portofolio",
  "/tentang",
  // // "/blog", // disembunyikan sementara // disembunyikan sementara
  "/faq",
  "/kontak",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, site.url).toString(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
