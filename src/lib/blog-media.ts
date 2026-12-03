import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { BlogContentBlock } from "@/lib/blog";

type PostMediaRow = {
  id: string;
  cover_image: string | null;
  content_blocks: BlogContentBlock[] | null;
};

export function collectBlogImageUrls(
  coverImage: string | null,
  blocks: BlogContentBlock[] | null,
) {
  const urls = new Set<string>();
  if (coverImage) urls.add(coverImage);
  for (const block of blocks ?? []) {
    if (block.type === "image" && block.src) urls.add(block.src);
  }
  return [...urls];
}

function getBlogStoragePath(urlValue: string) {
  const projectUrlValue = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!projectUrlValue) return null;

  try {
    const projectUrl = new URL(projectUrlValue);
    const imageUrl = new URL(urlValue);
    const prefix = "/storage/v1/object/public/blog-images/";

    if (imageUrl.origin !== projectUrl.origin || !imageUrl.pathname.startsWith(prefix)) {
      return null;
    }

    const path = decodeURIComponent(imageUrl.pathname.slice(prefix.length));
    if (
      !path ||
      path.startsWith("/") ||
      path.split("/").some((segment) => segment === "." || segment === "..")
    ) {
      return null;
    }

    return path;
  } catch {
    return null;
  }
}

/**
 * Deletes only blog-images bucket objects that are no longer referenced by any
 * remaining blog post. This is best-effort so a media cleanup failure never
 * rolls back a successful article edit or deletion.
 */
export async function cleanupUnusedBlogImageUrls(
  supabase: SupabaseClient,
  candidateUrls: string[],
  excludedPostId?: string,
) {
  const candidates = [...new Set(candidateUrls)];
  if (candidates.length === 0) return;

  const { data, error } = await supabase
    .from("blog_posts")
    .select("id,cover_image,content_blocks");

  if (error) {
    console.error("Could not check remaining blog image references:", error.message);
    return;
  }

  const referenced = new Set<string>();
  for (const row of (data ?? []) as PostMediaRow[]) {
    if (row.id === excludedPostId) continue;
    for (const url of collectBlogImageUrls(row.cover_image, row.content_blocks)) {
      referenced.add(url);
    }
  }

  const unusedPaths = candidates
    .filter((url) => !referenced.has(url))
    .map(getBlogStoragePath)
    .filter((path): path is string => Boolean(path));

  if (unusedPaths.length === 0) return;

  const { error: removeError } = await supabase.storage
    .from("blog-images")
    .remove(unusedPaths);

  if (removeError) {
    console.error("Could not clean up unused blog images:", removeError.message);
  }
}
