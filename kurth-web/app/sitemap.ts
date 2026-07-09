import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { especialidades } from "@/content/especialidades";
import { equipo } from "@/content/equipo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.url;
  const staticRoutes = ["", "/especialidades", "/equipo", "/clinica", "/opiniones", "/agenda", "/privacidad"];
  const items: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
  especialidades.forEach((e) =>
    items.push({
      url: `${base}/especialidades/${e.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );
  equipo.forEach((p) =>
    items.push({
      url: `${base}/equipo/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );
  return items;
}