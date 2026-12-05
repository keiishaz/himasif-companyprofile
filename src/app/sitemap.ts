import type { MetadataRoute } from "next";
import { getPublicContent } from "@/lib/public-content";
import { siteUrl } from "./site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const { management, activities } = await getPublicContent();
  return ["/", "/tentang", ...management.departments.map(({ slug }) => `/pengurus/${slug}`), ...activities.map(({ id }) => `/kegiatan/${id}`)]
    .map((path) => ({ url: new URL(path, siteUrl).href }));
}
