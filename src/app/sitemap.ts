import type { MetadataRoute } from "next";
import { blogArticles } from "@/data/blog";
import { createClient } from "@/utils/supabase/server";

export const dynamic = "force-dynamic";

const siteUrl = "https://www.styledbywomenzone.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/jahans-thread",
    "/womenzone",
    "/pretty-finds",
    "/shyamol",
    "/blog",
    ...blogArticles.map((article) => `/blog/${article.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/blog" ? 0.8 : 0.7,
  }));

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("id, updated_at")
      .eq("is_published", true);

    if (error) {
      console.error("Sitemap product URLs could not be loaded:", error.message);
    } else {
      for (const product of data ?? []) {
        entries.push({
          url: `${siteUrl}/product/${encodeURIComponent(product.id)}`,
          lastModified: product.updated_at ? new Date(product.updated_at) : new Date(),
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }
    }
  } catch (error) {
    console.error("Sitemap could not connect to the product catalogue:", error);
  }

  return entries;
}
