import type { MetadataRoute } from "next";
import { catalog, projects } from "@/lib/data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/mebel",
    "/vorota",
    "/konstrukcii",
    "/proekty",
    "/process",
    "/kontakty",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
  }));

  const catalogRoutes = catalog.map((item) => ({
    url: `${site.url}/${item.parent}/${item.slug}`,
    lastModified: now,
  }));

  const projectRoutes = projects.map((item) => ({
    url: `${site.url}/proekty/${item.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...catalogRoutes, ...projectRoutes];
}
