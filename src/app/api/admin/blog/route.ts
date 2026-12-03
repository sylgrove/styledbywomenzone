import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin-auth";
import {
  calculateReadingMinutes,
  type BlogContentBlock,
} from "@/lib/blog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
      if (!text) continue;
      blocks.push({ type: item.type, text });
      continue;
    }

    if (item.type === "list") {
      if (!Array.isArray(item.items)) return null;
      const items = item.items
        .filter((entry): entry is string => typeof entry === "string")
        .map((entry) => entry.trim().slice(0, 500))
        .filter(Boolean)
        .slice(0, 50);
      if (items.length) blocks.push({ type: "list", items });
      continue;
    }

    if (item.type === "image") {
      const src = cleanText(item.src, 2000);
      const alt = cleanText(item.alt, 250);
      const caption = cleanText(item.caption, 500);
      if (!src || !alt) return null;
      blocks.push({ type: "image", src, alt, ...(caption ? { caption } : {}) });
      continue;
    }

    return null;
  }

  return blocks;
}

export async function GET() {
  const admin = await getAdminContext();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from("blog_posts")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("Admin blog list failed:", error.message);
    return NextResponse.json({ error: "Unable to load blog posts." }, { status: 500 });
  }

  return NextResponse.json({ posts: data ?? [] });
}

export async function POST(request: Request) {
  const admin = await getAdminContext();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
      return NextResponse.json(
        { error: "Enter a title and a valid URL slug using lowercase letters, numbers and hyphens." },
        { status: 400 },
      );
    }
    if (!excerpt) {
      return NextResponse.json({ error: "Please add a short article excerpt." }, { status: 400 });
    }
    if (!coverImage) {
      return NextResponse.json({ error: "Please add a cover image before saving." }, { status: 400 });
    }
    if (!blocks || blocks.length === 0) {
      return NextResponse.json({ error: "Add at least one content block." }, { status: 400 });
    }
    if (isPublished && !blocks.some((block) => block.type === "paragraph" || block.type === "image")) {
      return NextResponse.json({ error: "Add some article content before publishing." }, { status: 400 });
    }

    const publishedAt = isPublished
      ? (body?.published_at ? new Date(body.published_at).toISOString() : new Date().toISOString())
      : null;

    const { data, error } = await admin.supabase
      .from("blog_posts")
      .insert({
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
      })
      .select("*")
      .single();

    if (error) {
      const message = error.code === "23505"
        ? "That URL slug is already in use. Choose a different slug."
        : "Unable to save the article.";
      console.error("Admin blog create failed:", error.message);
      return NextResponse.json({ error: message }, { status: error.code === "23505" ? 409 : 500 });
    }

    return NextResponse.json({ post: data }, { status: 201 });
  } catch (error) {
    console.error("Admin blog create request failed:", error);
    return NextResponse.json({ error: "Invalid article data." }, { status: 400 });
  }
}
