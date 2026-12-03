import type { MetadataRoute } from "next";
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
    "/faq",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: siteUrl + route,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/blog" ? 0.8 : 0.7,
  }));

  try {
    const supabase = await createClient();
    const [productsResult, postsResult] = await Promise.all([
      supabase
        .from("products")
        .select("id, updated_at")
        .eq("is_published", true),
      supabase
        .from("blog_posts")
        .select("slug, updated_at, published_at")
        .eq("is_published", true),
    ]);

    if (productsResult.error) {
      console.error("Sitemap product URLs could not be loaded:", productsResult.error.message);
    } else {
      for (const product of productsResult.data ?? []) {
        entries.push({
          url: siteUrl + "/product/" + encodeURIComponent(product.id),
          lastModified: product.updated_at ? new Date(product.updated_at) : new Date(),
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }
    }

    if (postsResult.error) {
      console.error("Sitemap blog URLs could not be loaded:", postsResult.error.message);
    } else {
      for (const post of postsResult.data ?? []) {
        entries.push({
          url: siteUrl + "/blog/" + post.slug,
          lastModified: post.updated_at ? new Date(post.updated_at) : new Date(post.published_at ?? new Date()),
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  } catch (error) {
    console.error("Sitemap could not connect to the published catalogue:", error);
  }

  return entries;
}
