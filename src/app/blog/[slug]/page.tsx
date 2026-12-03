import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import { blogArticles } from "@/data/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image, alt: article.title }],
      publishedTime: new Date(article.publishedAt).toISOString(),
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const articleUrl = `https://www.styledbywomenzone.com/blog/${article.slug}`;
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
  const shopName = clothingGuideSlugs.has(article.slug) ? "Jahan's Thread" : "WomenZone";
  const shopDescription = clothingGuideSlugs.has(article.slug)
    ? "Explore clothing and everyday styles from Jahan's Thread."
    : "Explore jewellery and finishing touches from WomenZone.";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: [`https://www.styledbywomenzone.com${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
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
    mainEntityOfPage: articleUrl,
  };

  return (
    <main className="min-h-screen bg-[#fffdfa] text-[#292321]">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <Link href="/blog" className="text-xs text-[#765d55] underline underline-offset-4">← Back to Style Journal</Link>
        <header className="mt-9">
          <p className="text-[10px] tracking-[3px] text-[#9b7770]">{article.category} <span className="mx-2 text-[#c7b5a7]">·</span> {article.readingTime}</p>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-[#3f302e] sm:text-6xl">{article.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#82766e]">{article.excerpt}</p>
          <p className="mt-5 text-xs text-[#9a8b82]">By Styled By Womenzone <span className="mx-2">·</span> {new Date(article.publishedAt).toLocaleDateString("en-BD", { day: "numeric", month: "long", year: "numeric" })}</p>
        </header>
        <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-[#f1eae4]">
          <Image src={article.image} alt={article.title} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl text-[#403331] sm:text-3xl">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-sm leading-8 text-[#6f655e] sm:text-base">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {section.tips && (
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6f655e]">
                  {section.tips.map((tip) => <li key={tip}>{tip}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
        <div className="mt-14 border border-[#e9dfd8] bg-[#faf6f1] p-6 sm:p-8">
          <p className="text-[9px] tracking-[2px] text-[#9b7770]">EXPLORE THE COLLECTION</p>
          <h2 className="mt-3 font-serif text-2xl text-[#403331]">Bring the ideas into your own style.</h2>
          <p className="mt-3 text-sm leading-7 text-[#786e68]">{shopDescription}</p>
          <Link
            href={shopHref}
            className="mt-5 inline-block bg-[#493638] px-6 py-3 text-[9px] tracking-[2px] text-white transition hover:bg-[#76575a]"
          >
            {clothingGuideSlugs.has(article.slug) ? "SHOP JAHAN'S THREAD" : "EXPLORE WOMENZONE"}
          </Link>
        </div>
        <div className="mt-14 border-t border-[#eee5df] pt-8">
          <Link href="/blog" className="text-xs tracking-wide text-[#765d55] underline underline-offset-4">MORE FROM THE STYLE JOURNAL</Link>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
