import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import { createClient } from "@/utils/supabase/server";
import type { BlogPost } from "@/lib/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bangladesh & Sylhet Style Journal | Fashion and Jewellery Guides",
  description:
    "Read fashion and jewellery styling ideas, Eid outfit guides, online shopping tips and local style stories for Bangladesh and Sylhet from Styled By Womenzone.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: "Style Journal | Styled By Womenzone",
    description:
      "Practical clothing and jewellery styling ideas, accessory inspiration and care guides.",
  },
};

export default async function BlogPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("id,slug,title,excerpt,category,cover_image,published_at,reading_minutes")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Public blog posts could not be loaded:", error.message);
  }

  const blogPosts = (data ?? []) as Pick<BlogPost, "id" | "slug" | "title" | "excerpt" | "category" | "cover_image" | "published_at" | "reading_minutes">[];

  return (
    <main className="min-h-screen bg-[#fffdfa] text-[#292321]">
      <SiteHeader />
      <section className="bg-[#f8f1ec] px-5 py-16 text-center sm:py-24">
        <p className="text-[10px] tracking-[4px] text-[#a17b72]">THE WOMENZONE JOURNAL</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-[#3f302e] sm:text-6xl">A little inspiration for your everyday style.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#82766e]">Explore clothing and jewellery ideas, Eid outfit inspiration, online shopping checklists and local style guides for Bangladesh and Sylhet.</p>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 flex items-end justify-between gap-5">
          <div>
            <p className="text-[10px] tracking-[4px] text-[#a17b72]">STYLE NOTES & GUIDES</p>
            <h2 className="mt-3 font-serif text-3xl text-[#3f302e] sm:text-4xl">Latest articles</h2>
          </div>
          <Link href="/" className="hidden text-xs text-[#765d55] underline underline-offset-4 sm:inline">Back to shop</Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((article) => (
            <article key={article.slug} className="group min-w-0">
              <Link href={`/blog/${article.slug}`} className="block">
                <div className="relative aspect-[16/11] overflow-hidden bg-[#f1eae4]">
                  <Image src={article.cover_image} alt={article.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="pt-5">
                  <p className="text-[9px] tracking-[2px] text-[#9b7770]">{article.category} <span className="mx-2 text-[#c7b5a7]">·</span> {article.reading_minutes} min read</p>
                  <h2 className="mt-3 font-serif text-2xl leading-snug text-[#403331] transition group-hover:text-[#9b626e]">{article.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#82766e]">{article.excerpt}</p>
                  <span className="mt-5 inline-block text-[9px] tracking-[1.5px] text-[#866c63] underline underline-offset-4">READ ARTICLE</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <footer className="border-t border-[#eee5df] bg-[#f8f4ef] px-5 py-8 text-center">
        <Link href="/" className="text-[10px] tracking-[2px] text-[#765d55] underline underline-offset-4">RETURN TO STYLED BY WOMENZONE</Link>
      </footer>
    </main>
  );
}
