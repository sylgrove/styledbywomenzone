import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import { createClient } from "@/utils/supabase/server";
import type { BlogContentBlock, BlogPost } from "@/lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

async function getPublishedPost(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("Public blog article could not be loaded:", error.message);
    return null;
  }

  return (data ?? null) as BlogPost | null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedPost(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.excerpt,
    alternates: { canonical: "/blog/" + article.slug },
    openGraph: {
      type: "article",
      title: article.seo_title || article.title,
      description: article.seo_description || article.excerpt,
      images: [{ url: article.cover_image, alt: article.title }],
      publishedTime: article.published_at || article.created_at,
      modifiedTime: article.updated_at,
    },
  };
}

function ArticleBlock({ block }: { block: BlogContentBlock }) {
  if (block.type === "heading") {
    return <h2 className="font-serif text-2xl text-[#403331] sm:text-3xl">{block.text}</h2>;
  }

  if (block.type === "paragraph") {
    return <p className="text-sm leading-8 text-[#6f655e] sm:text-base">{block.text}</p>;
  }

  if (block.type === "list") {
    return (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[#6f655e] sm:text-base">
        {block.items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    );
  }

  return (
    <figure className="space-y-3">
      <Image
        src={block.src}
        alt={block.alt}
        width={1200}
        height={800}
        className="h-auto w-full object-contain"
      />
      {block.caption && (
        <figcaption className="text-center text-xs leading-6 text-[#93847a]">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getPublishedPost(slug);
  if (!article) notFound();

  const articleUrl = "https://www.styledbywomenzone.com/blog/" + article.slug;
  const clothingGuideSlugs = new Set([
    "how-to-style-kurtis",
    "eid-outfit-ideas-bangladesh",
    "choose-three-piece-online-bangladesh",
    "everyday-modest-wardrobe-bangladesh",
    "sylhet-wedding-guest-outfit-guide",
    "eid-shopping-checklist-sylhet",
    "online-fashion-shopping-sylhet",
  ]);
  const shopHref = clothingGuideSlugs.has(article.slug) ? "/jahans-thread" : "/womenzone";
  const shopDescription = clothingGuideSlugs.has(article.slug)
    ? "Explore clothing and everyday styles from Jahan's Thread."
    : "Explore jewellery and finishing touches from WomenZone.";

  const relatedClothingSlugs = [
    "how-to-style-kurtis",
    "eid-outfit-ideas-bangladesh",
    "choose-three-piece-online-bangladesh",
    "everyday-modest-wardrobe-bangladesh",
    "sylhet-wedding-guest-outfit-guide",
    "eid-shopping-checklist-sylhet",
    "online-fashion-shopping-sylhet",
  ];
  const relatedJewellerySlugs = [
    "how-to-care-for-artificial-jewellery",
    "choosing-jewellery-for-your-outfit",
    "monsoon-clothing-jewellery-care-bangladesh",
  ];
  const relatedSlugs = (clothingGuideSlugs.has(article.slug)
    ? relatedClothingSlugs
    : relatedJewellerySlugs
  ).filter((slug) => slug !== article.slug);

  const supabase = await createClient();
  const { data: relatedRows, error: relatedError } = await supabase
    .from("blog_posts")
    .select("slug,title,excerpt")
    .in("slug", relatedSlugs)
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(3);

  if (relatedError) {
    console.error("Related journal articles could not be loaded:", relatedError.message);
  }
  const relatedArticles = relatedRows ?? [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seo_description || article.excerpt,
    image: [article.cover_image],
    datePublished: article.published_at || article.created_at,
    dateModified: article.updated_at,
    author: {
      "@type": "Organization",
      name: "Styled By Womenzone",
      url: "https://www.styledbywomenzone.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Styled By Womenzone",
      url: "https://www.styledbywomenzone.com",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    inLanguage: "en-BD",
    articleSection: article.category,
  };

  return (
    <main className="min-h-screen bg-[#fffdfa] text-[#292321]">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-xs text-[#765d55]"><Link href="/" className="underline underline-offset-4">Home</Link><span className="mx-2">/</span><Link href="/blog" className="underline underline-offset-4">Style Journal</Link><span className="mx-2">/</span><span aria-current="page" className="text-[#9b858e]">{article.title}</span></nav>
        <header className="mt-9">
          <p className="text-[10px] tracking-[3px] text-[#9b7770]">
            {article.category} <span className="mx-2 text-[#c7b5a7]">·</span> {article.reading_minutes} min read
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-[#3f302e] sm:text-6xl">{article.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#82766e]">{article.excerpt}</p>
          <p className="mt-5 text-xs text-[#9a8b82]">
            <Link href="/about" className="underline underline-offset-4">By Styled By Womenzone</Link> <span className="mx-2">·</span>
            {new Date(article.published_at || article.created_at).toLocaleDateString("en-BD", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-[#f1eae4]">
          <Image
            src={article.cover_image}
            alt={article.title}
            fill
            priority
                sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-7">
          {(article.content_blocks ?? []).map((block, index) => (
            <ArticleBlock key={index} block={block} />
          ))}
        </div>

        <div className="mt-14 border border-[#e9dfd8] bg-[#faf6f1] p-6 sm:p-8">
          <p className="text-[9px] tracking-[2px] text-[#9b7770]">EXPLORE THE COLLECTION</p>
          <h2 className="mt-3 font-serif text-2xl text-[#403331]">Bring the ideas into your own style.</h2>
          <p className="mt-3 text-sm leading-7 text-[#786e68]">{shopDescription}</p>
          <Link href={shopHref} className="mt-5 inline-block bg-[#493638] px-6 py-3 text-[9px] tracking-[2px] text-white transition hover:bg-[#76575a]">
            {clothingGuideSlugs.has(article.slug) ? "SHOP JAHAN'S THREAD" : "EXPLORE WOMENZONE"}
          </Link>
        </div>

        <div className="mt-14 border-t border-[#eee5df] pt-8">
          <Link href="/blog" className="text-xs tracking-wide text-[#765d55] underline underline-offset-4">MORE FROM THE STYLE JOURNAL</Link>
        </div>
      </article>
      {relatedArticles.length > 0 && (
        <section aria-labelledby="related-journal-heading" className="border-t border-[#eee5df] bg-[#faf6f1] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <p className="text-[10px] tracking-[3px] text-[#a17b72]">KEEP EXPLORING</p>
            <h2 id="related-journal-heading" className="mt-3 font-serif text-3xl text-[#403331]">More from the Style Journal</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {relatedArticles.map((related) => (
                <Link key={related.slug} href={`/blog/${related.slug}`} className="border border-[#e9dfd8] bg-white p-5 transition hover:border-[#c9aaa0]">
                  <p className="text-sm font-medium leading-6 text-[#493638]">{related.title}</p>
                  <p className="mt-3 text-xs leading-6 text-[#82766e]">{related.excerpt}</p>
                  <span className="mt-4 inline-block text-[9px] tracking-[1.5px] text-[#866c63] underline underline-offset-4">READ ARTICLE</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
