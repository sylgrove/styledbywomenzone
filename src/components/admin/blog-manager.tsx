"use client";

import Image from "next/image";
import { useCallback, useMemo, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import type { BlogContentBlock, BlogPost } from "@/lib/blog";

type EditorPost = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  cover_image: string;
  content_blocks: BlogContentBlock[];
  is_published: boolean;
  seo_title: string;
  seo_description: string;
};

const emptyPost = (): EditorPost => ({
  title: "",
  slug: "",
  excerpt: "",
  category: "STYLE GUIDE",
  cover_image: "",
  content_blocks: [
    { type: "heading", text: "Introduction" },
    { type: "paragraph", text: "" },
  ],
  is_published: false,
  seo_title: "",
  seo_description: "",
});

const inputClass = "w-full border border-[#e2d8d0] bg-white px-3 py-3 text-sm text-[#332a27] outline-none transition focus:border-[#9b6b70]";
const labelClass = "mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#806f66]";

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function formatDate(value: string | null) {
  if (!value) return "Not published";
  return new Date(value).toLocaleDateString("en-BD", { day: "numeric", month: "short", year: "numeric" });
}

async function uploadImage(file: File, folder: string) {
  const form = new FormData();
  form.set("file", file);
  form.set("folder", folder || "draft");
  const response = await fetch("/api/admin/blog/upload", { method: "POST", body: form });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.url) throw new Error(result?.error || "Image upload failed.");
  return result.url as string;
}

export default function BlogManager({ initialPosts }: { initialPosts: BlogPost[] }) {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [editor, setEditor] = useState<EditorPost | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "drafts">("all");
  const [search, setSearch] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [busyImage, setBusyImage] = useState<number | "cover" | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/blog", { cache: "no-store" });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || "Unable to load articles.");
      setPosts(result.posts ?? []);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to load articles.");
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesFilter = filter === "all" || (filter === "published" && post.is_published) || (filter === "drafts" && !post.is_published);
      const matchesSearch = !term || post.title.toLowerCase().includes(term) || post.slug.toLowerCase().includes(term) || post.category.toLowerCase().includes(term);
      return matchesFilter && matchesSearch;
    });
  }, [posts, filter, search]);

  function startNew() {
    setEditor(emptyPost());
    setSlugTouched(false);
    setMessage("");
  }

  function startEdit(post: BlogPost) {
    setEditor({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      category: post.category,
      cover_image: post.cover_image,
      content_blocks: post.content_blocks ?? [],
      is_published: post.is_published,
      seo_title: post.seo_title ?? "",
      seo_description: post.seo_description ?? "",
    });
    setSlugTouched(true);
    setMessage("");
  }

  function updateEditor<K extends keyof EditorPost>(key: K, value: EditorPost[K]) {
    setEditor((current) => current ? { ...current, [key]: value } : current);
  }

  function updateBlock(index: number, patch: Record<string, unknown>) {
    setEditor((current) => {
      if (!current) return current;
      const content = [...current.content_blocks];
      content[index] = { ...content[index], ...patch } as BlogContentBlock;
      return { ...current, content_blocks: content };
    });
  }

  function addBlock(block: BlogContentBlock) {
    setEditor((current) => current ? { ...current, content_blocks: [...current.content_blocks, block] } : current);
  }

  function removeBlock(index: number) {
    setEditor((current) => current ? { ...current, content_blocks: current.content_blocks.filter((_, i) => i !== index) } : current);
  }

  function moveBlock(index: number, direction: -1 | 1) {
    setEditor((current) => {
      if (!current) return current;
      const next = index + direction;
      if (next < 0 || next >= current.content_blocks.length) return current;
      const blocks = [...current.content_blocks];
      [blocks[index], blocks[next]] = [blocks[next], blocks[index]];
      return { ...current, content_blocks: blocks };
    });
  }

  async function handleCoverUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !editor) return;
    setUploading(true);
    setBusyImage("cover");
    setMessage("");
    try {
      const url = await uploadImage(file, editor.slug || slugify(editor.title) || "draft");
      updateEditor("cover_image", url);
      setMessage("Cover image uploaded.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Cover upload failed.");
    } finally {
      setUploading(false);
      setBusyImage(null);
    }
  }

  async function handleInlineUpload(index: number, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !editor) return;
    setUploading(true);
    setBusyImage(index);
    setMessage("");
    try {
      const url = await uploadImage(file, editor.slug || slugify(editor.title) || "draft");
      updateBlock(index, {
        src: url,
        alt: file.name.replace(/\\.[^.]+$/, "").replace(/[-_]+/g, " "),
      });
      setMessage("Article image uploaded.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
      setBusyImage(null);
    }
  }

  async function savePost(publish: boolean) {
    if (!editor || saving || uploading) return;
    setSaving(true);
    setMessage("");
    try {
      const payload = { ...editor, is_published: publish, slug: editor.slug.trim() || slugify(editor.title) };
      const url = editor.id ? "/api/admin/blog/" + editor.id : "/api/admin/blog";
      const response = await fetch(url, {
        method: editor.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || "Could not save article.");
      setEditor(null);
      setMessage(publish ? "Article published successfully." : "Draft saved successfully.");
      await loadPosts();
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save article.");
    } finally {
      setSaving(false);
    }
  }

  async function deletePost(post: BlogPost) {
    const confirmed = window.confirm("Delete \"" + post.title + "\" permanently? The published article will be removed from the website.");
    if (!confirmed) return;
    setMessage("");
    try {
      const response = await fetch("/api/admin/blog/" + post.id, { method: "DELETE" });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || "Could not delete article.");
      setPosts((current) => current.filter((item) => item.id !== post.id));
      if (editor?.id === post.id) setEditor(null);
      setMessage("Article deleted.");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete article.");
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] tracking-[2px] text-[#927b61]">EDITORIAL</p>
          <h2 className="mt-2 font-serif text-3xl text-[#403331]">Style Journal</h2>
          <p className="mt-2 text-sm text-gray-500">Create articles, update cover photos and arrange images inside each post.</p>
        </div>
        {!editor && <button type="button" onClick={startNew} className="bg-[#493638] px-5 py-3 text-xs font-semibold tracking-[1.5px] text-white transition hover:bg-[#76575a]">+ NEW ARTICLE</button>}
      </div>

      {message && (
        <div role="status" className="mb-5 border border-[#e4d6ce] bg-white px-4 py-3 text-sm text-[#5d4942]">
          {message}
          <button type="button" onClick={() => setMessage("")} className="float-right ml-4 text-gray-500" aria-label="Dismiss message">×</button>
        </div>
      )}

      {editor ? (
        <div className="border border-[#e7ddd6] bg-white p-4 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#eee7e1] pb-5">
            <div>
              <p className="text-[9px] tracking-[2px] text-[#9b7770]">{editor.id ? "EDIT ARTICLE" : "NEW ARTICLE"}</p>
              <h3 className="mt-2 font-serif text-2xl text-[#403331]">{editor.id ? "Update your story" : "Write a new story"}</h3>
            </div>
            <button type="button" onClick={() => setEditor(null)} className="border border-[#e2d8d0] px-4 py-2 text-xs text-[#6c5c55]">CLOSE EDITOR</button>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
            <div className="space-y-5">
              <div>
                <label className={labelClass}>Article title</label>
                <input className={inputClass} value={editor.title} maxLength={160} onChange={(event) => {
                  const title = event.target.value;
                  setEditor((current) => current ? { ...current, title, ...(slugTouched ? {} : { slug: slugify(title) }) } : current);
                }} placeholder="Write a clear, engaging title" />
              </div>
              <div>
                <label className={labelClass}>URL slug</label>
                <input className={inputClass} value={editor.slug} maxLength={120} onChange={(event) => { setSlugTouched(true); updateEditor("slug", slugify(event.target.value)); }} placeholder="your-article-url" />
                <p className="mt-1 text-[11px] text-gray-400">Public URL: /blog/{editor.slug || "your-article-url"}</p>
              </div>
              <div>
                <label className={labelClass}>Short introduction / excerpt</label>
                <textarea className={inputClass} rows={3} maxLength={500} value={editor.excerpt} onChange={(event) => updateEditor("excerpt", event.target.value)} placeholder="A short summary shown on the blog listing and search results." />
                <p className="mt-1 text-right text-[10px] text-gray-400">{editor.excerpt.length}/500</p>
              </div>
              <div>
                <label className={labelClass}>Content blocks</label>
                <p className="mb-3 text-xs leading-6 text-gray-500">Add headings, paragraphs, lists and images in the order you want them to appear on the article page.</p>
                <div className="space-y-3">
                  {editor.content_blocks.map((block, index) => (
                    <div key={index} className="border border-[#e9e2dc] bg-[#fffdfa] p-3 sm:p-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[9px] font-semibold tracking-[1.5px] text-[#9b7770]">{String(index + 1).padStart(2, "0")} · {block.type.toUpperCase()}</span>
                        <div className="flex items-center gap-2">
                          <button type="button" disabled={index === 0} onClick={() => moveBlock(index, -1)} className="border border-[#e2d8d0] px-2 py-1 text-xs disabled:opacity-30" aria-label="Move block up">↑</button>
                          <button type="button" disabled={index === editor.content_blocks.length - 1} onClick={() => moveBlock(index, 1)} className="border border-[#e2d8d0] px-2 py-1 text-xs disabled:opacity-30" aria-label="Move block down">↓</button>
                          <button type="button" onClick={() => removeBlock(index)} className="border border-red-200 px-2 py-1 text-xs text-red-600">Remove</button>
                        </div>
                      </div>

                      {block.type === "heading" && <input className={inputClass} value={block.text} maxLength={180} onChange={(event) => updateBlock(index, { text: event.target.value })} placeholder="Section heading" />}
                      {block.type === "paragraph" && <textarea className={inputClass} rows={5} maxLength={8000} value={block.text} onChange={(event) => updateBlock(index, { text: event.target.value })} placeholder="Write a paragraph..." />}
                      {block.type === "list" && (
                        <div>
                          <textarea className={inputClass} rows={4} value={block.items.join("\n")} onChange={(event) => updateBlock(index, { items: event.target.value.split("\n").slice(0, 50) })} placeholder={"One list item per line\nFirst point\nSecond point"} />
                          <p className="mt-1 text-[10px] text-gray-400">One item per line.</p>
                        </div>
                      )}
                      {block.type === "image" && (
                        <div className="space-y-3">
                          {block.src ? (
                            <div className="relative aspect-[16/9] overflow-hidden bg-[#f3eeea]">
                              <Image src={block.src} alt={block.alt || "Article image"} fill unoptimized sizes="(max-width: 768px) 100vw, 700px" className="object-contain" />
                            </div>
                          ) : (
                            <div className="flex aspect-[16/9] items-center justify-center bg-[#f3eeea] text-xs text-gray-400">No image uploaded yet</div>
                          )}
                          <label className="inline-flex cursor-pointer border border-[#d9c8bd] px-4 py-2 text-[10px] tracking-[1px] text-[#765d55]">
                            {busyImage === index ? "UPLOADING..." : block.src ? "REPLACE IMAGE" : "UPLOAD IMAGE"}
                            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={uploading} onChange={(event) => void handleInlineUpload(index, event)} />
                          </label>
                          <input className={inputClass} value={block.alt} onChange={(event) => updateBlock(index, { alt: event.target.value })} placeholder="Image description (alt text)" />
                          <input className={inputClass} value={block.caption ?? ""} onChange={(event) => updateBlock(index, { caption: event.target.value })} placeholder="Optional image caption" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => addBlock({ type: "heading", text: "" })} className="border border-[#e2d8d0] bg-white px-3 py-2 text-xs">+ Heading</button>
                  <button type="button" onClick={() => addBlock({ type: "paragraph", text: "" })} className="border border-[#e2d8d0] bg-white px-3 py-2 text-xs">+ Paragraph</button>
                  <button type="button" onClick={() => addBlock({ type: "list", items: [""] })} className="border border-[#e2d8d0] bg-white px-3 py-2 text-xs">+ List</button>
                  <button type="button" onClick={() => addBlock({ type: "image", src: "", alt: "", caption: "" })} className="border border-[#e2d8d0] bg-white px-3 py-2 text-xs">+ Image</button>
                </div>
              </div>
            </div>

            <aside className="space-y-5">
              <div>
                <label className={labelClass}>Cover image</label>
                {editor.cover_image ? (
                  <div className="relative mb-3 aspect-[4/3] overflow-hidden bg-[#f3eeea]">
                    <Image src={editor.cover_image} alt={editor.title || "Article cover"} fill unoptimized sizes="300px" className="object-cover" />
                  </div>
                ) : <div className="mb-3 flex aspect-[4/3] items-center justify-center bg-[#f3eeea] text-xs text-gray-400">No cover image</div>}
                <label className="inline-flex cursor-pointer border border-[#d9c8bd] px-4 py-2 text-[10px] tracking-[1px] text-[#765d55]">
                  {busyImage === "cover" ? "UPLOADING..." : editor.cover_image ? "CHANGE COVER IMAGE" : "UPLOAD COVER IMAGE"}
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={uploading} onChange={(event) => void handleCoverUpload(event)} />
                </label>
                <p className="mt-2 text-[10px] leading-5 text-gray-400">JPG, PNG or WebP. Maximum 8 MB.</p>
              </div>
              <div>
                <label className={labelClass}>Category</label>
                <input className={inputClass} value={editor.category} onChange={(event) => updateEditor("category", event.target.value)} placeholder="e.g. SYLHET STYLE GUIDE" />
              </div>
              <div>
                <label className={labelClass}>SEO title</label>
                <input className={inputClass} value={editor.seo_title} maxLength={160} onChange={(event) => updateEditor("seo_title", event.target.value)} placeholder="Optional search title" />
              </div>
              <div>
                <label className={labelClass}>SEO description</label>
                <textarea className={inputClass} rows={4} maxLength={320} value={editor.seo_description} onChange={(event) => updateEditor("seo_description", event.target.value)} placeholder="Optional search description" />
              </div>
              <div className="border border-[#eee5df] bg-[#faf6f1] p-4">
                <p className="text-[9px] tracking-[2px] text-[#9b7770]">PUBLISHING</p>
                <p className="mt-2 text-xs leading-6 text-[#786e68]">{editor.is_published ? "This article is currently set to publish when saved." : "This article will be saved as a private draft."}</p>
              </div>
            </aside>
          </div>

          <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[#eee7e1] pt-5">
            <button type="button" onClick={() => setEditor(null)} disabled={saving || uploading} className="border border-[#e2d8d0] px-5 py-3 text-xs text-[#6c5c55] disabled:opacity-50">CANCEL</button>
            <button type="button" onClick={() => void savePost(false)} disabled={saving || uploading} className="border border-[#493638] px-5 py-3 text-xs text-[#493638] disabled:opacity-50">{saving ? "SAVING..." : "SAVE AS DRAFT"}</button>
            <button type="button" onClick={() => void savePost(true)} disabled={saving || uploading} className="bg-[#493638] px-6 py-3 text-xs tracking-[1px] text-white disabled:opacity-50">{saving ? "SAVING..." : "PUBLISH / UPDATE"}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <input className={inputClass} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search articles by title, slug or category..." />
            <div className="flex shrink-0 gap-2">
              {(["all", "published", "drafts"] as const).map((option) => (
                <button key={option} type="button" onClick={() => setFilter(option)} className={filter === option ? "border border-[#493638] bg-[#493638] px-3 py-2 text-[10px] uppercase tracking-[1px] text-white" : "border border-[#e2d8d0] bg-white px-3 py-2 text-[10px] uppercase tracking-[1px] text-[#76675f]"}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          {loading ? (
            <div className="border border-[#e9dfd8] bg-white p-10 text-center text-sm text-gray-500">Loading articles...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="border border-[#e9dfd8] bg-white p-10 text-center">
              <p className="font-serif text-xl text-[#403331]">No articles found</p>
              <p className="mt-2 text-sm text-gray-500">Create your first article or change the search filter.</p>
            </div>
          ) : (
            <div className="overflow-hidden border border-[#e9dfd8] bg-white">
              {filteredPosts.map((post) => (
                <article key={post.id} className="flex flex-col gap-4 border-b border-[#eee7e1] p-4 last:border-b-0 sm:flex-row sm:items-center sm:p-5">
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#f3eeea] sm:h-20 sm:w-32 sm:aspect-auto">
                    <Image src={post.cover_image} alt={post.title} fill unoptimized sizes="128px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={post.is_published ? "text-[9px] font-semibold tracking-[1px] text-green-700" : "text-[9px] font-semibold tracking-[1px] text-amber-700"}>{post.is_published ? "PUBLISHED" : "DRAFT"}</span>
                      <span className="text-[9px] tracking-[1px] text-[#9b7770]">{post.category}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-[#403331]">{post.title}</h3>
                    <p className="mt-1 truncate text-xs text-gray-500">/blog/{post.slug}</p>
                    <p className="mt-1 text-[10px] text-gray-400">{post.is_published ? "Published " + formatDate(post.published_at) : "Updated " + formatDate(post.updated_at)}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {post.is_published && <a href={"/blog/" + post.slug} target="_blank" rel="noreferrer" className="border border-[#e2d8d0] px-3 py-2 text-[10px] text-[#76675f]">VIEW</a>}
                    <button type="button" onClick={() => startEdit(post)} className="border border-[#d9c8bd] px-4 py-2 text-[10px] tracking-[1px] text-[#765d55]">EDIT</button>
                    <button type="button" onClick={() => void deletePost(post)} className="border border-red-200 px-3 py-2 text-[10px] text-red-600">DELETE</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
