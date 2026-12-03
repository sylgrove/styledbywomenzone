import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin-auth";
import {
  calculateReadingMinutes,
  type BlogContentBlock,
} from "@/lib/blog";
import { cleanupUnusedBlogImageUrls, collectBlogImageUrls } from "@/lib/blog-media";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function normalizeBlocks(value: unknown): BlogContentBlock[] | null {
  if (!Array.isArray(value) || value.length > 200) return null;
  const blocks: BlogContentBlock[] = [];

  for (const raw of value) {
    if (!raw || typeof raw !== "object" || !("type" in raw)) return null;
    const item = raw as Record<string, unknown>;

    if (item.type === "heading" || item.type === "paragraph") {
      const text = cleanText(item.text, item.type === "heading" ? 180 : 8000);
      if (text) blocks.push({ type: item.type, text });
    } else if (item.type === "list") {
      if (!Array.isArray(item.items)) return null;
      const items = item.items
        .filter((entry): entry is string => typeof entry === "string")
        .map((entry) => entry.trim().slice(0, 500))
        .filter(Boolean)
        .slice(0, 50);
      if (items.length) blocks.push({ type: "list", items });
    } else if (item.type === "image") {
      const src = cleanText(item.src, 2000);
      const alt = cleanText(item.alt, 250);
      const caption = cleanText(item.caption, 500);
      if (!src || !alt) return null;
      blocks.push({ type: "image", src, alt, ...(caption ? { caption } : {}) });
    } else {
      return null;
    }
  }

  return blocks;
}

export async function PATCH(request: Request, context: Context) {
  const admin = await getAdminContext();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const title = cleanText(body?.title, 160);
    const slug = cleanText(body?.slug, 120);
    const excerpt = cleanText(body?.excerpt, 500);
    const category = cleanText(body?.category, 80) || "STYLE GUIDE";
    const coverImage = cleanText(body?.cover_image, 2000);
    const blocks = normalizeBlocks(body?.content_blocks);
    const isPublished = body?.is_published === true;
    const seoTitle = cleanText(body?.seo_title, 160) || null;
    const seoDescription = cleanText(body?.seo_description, 320) || null;

    if (!title || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return NextResponse.json({ error: "Enter a title and a valid URL slug." }, { status: 400 });
    }
    if (!excerpt || !coverImage || !blocks || blocks.length === 0) {
      return NextResponse.json(
        { error: "A short excerpt, cover image and article content are required." },
        { status: 400 },
      );
    }

    const { data: existing, error: existingError } = await admin.supabase
      .from("blog_posts")
      .select("id,cover_image,content_blocks,published_at")
      .eq("id", id)
      .maybeSingle();

    if (existingError || !existing) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    const publishedAt = isPublished
      ? (existing.published_at ?? new Date().toISOString())
      : existing.published_at;

    const { data, error } = await admin.supabase
      .from("blog_posts")
      .update({
        title,
        slug,
        excerpt,
        category,
        cover_image: coverImage,
        content_blocks: blocks,
        is_published: isPublished,
        published_at: publishedAt,
        reading_minutes: calculateReadingMinutes(blocks),
        seo_title: seoTitle,
        seo_description: seoDescription,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      const message = error.code === "23505"
        ? "That URL slug is already in use. Choose a different slug."
        : "Unable to update the article.";
      console.error("Admin blog update failed:", error.message);
      return NextResponse.json({ error: message }, { status: error.code === "23505" ? 409 : 500 });
    }

    const oldUrls = collectBlogImageUrls(existing.cover_image, existing.content_blocks as BlogContentBlock[]);
    const newUrls = new Set(collectBlogImageUrls(data.cover_image, data.content_blocks as BlogContentBlock[]));
    await cleanupUnusedBlogImageUrls(
      admin.supabase,
      oldUrls.filter((url) => !newUrls.has(url)),
      id,
    );

    return NextResponse.json({ post: data });
  } catch (error) {
    console.error("Admin blog update request failed:", error);
    return NextResponse.json({ error: "Invalid article data." }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: Context) {
  const admin = await getAdminContext();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid article ID." }, { status: 400 });
  }

  const { data: existing, error: readError } = await admin.supabase
    .from("blog_posts")
    .select("id,cover_image,content_blocks")
    .eq("id", id)
    .maybeSingle();

  if (readError || !existing) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  const { error } = await admin.supabase.from("blog_posts").delete().eq("id", id);
  if (error) {
    console.error("Admin blog delete failed:", error.message);
    return NextResponse.json({ error: "Unable to delete the article." }, { status: 500 });
  }

  await cleanupUnusedBlogImageUrls(
    admin.supabase,
    collectBlogImageUrls(existing.cover_image, existing.content_blocks as BlogContentBlock[]),
  );

  return NextResponse.json({ success: true });
}
