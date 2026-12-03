import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "About Styled By Womenzone | Online Shopping in Bangladesh",
  description: "Learn about Styled By Womenzone, a Bangladesh-focused online shopping destination bringing together Jahan's Thread, WomenZone, Pretty Finds and Shyamol.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "About Styled By Womenzone",
    description: "Meet the four collections brought together by Styled By Womenzone in Bangladesh.",
  },
};

const brands = [
  { name: "Jahan's Thread", description: "Women's clothing and fashion, including selected three-piece sets and everyday styles.", href: "/jahans-thread" },
  { name: "WomenZone", description: "Fashion jewellery, including rings, bangles and bracelets.", href: "/womenzone" },
  { name: "Pretty Finds", description: "Beauty products, accessories and everyday essentials.", href: "/pretty-finds" },
  { name: "Shyamol", description: "A collection dedicated to handcrafted and designer pieces.", href: "/shyamol" },
];

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Styled By Womenzone",
    url: "https://www.styledbywomenzone.com/about",
    about: { "@id": "https://www.styledbywomenzone.com/#organization" },
    isPartOf: { "@id": "https://www.styledbywomenzone.com/#website" },
    inLanguage: "en-BD",
  };

  return (
    <main className="min-h-screen bg-[#fffdfa] text-[#292321]">
      <SiteHeader />
      <section className="bg-[#f8f1ec] px-5 py-16 text-center sm:py-24">
        <p className="text-[10px] tracking-[4px] text-[#a17b72]">OUR STORY</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-[#3f302e] sm:text-6xl">One destination. Four distinctive collections.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#82766e]">Styled By Womenzone brings together clothing, jewellery, beauty finds and handcrafted pieces in one online shopping destination for Bangladesh.</p>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl text-[#403331] sm:text-4xl">A considered collection of brands</h2>
          <p className="mt-5 text-sm leading-8 text-[#786e68]">Each collection has its own focus, so shoppers can explore different product categories while using one shared shopping experience. Product pages show the available description, price, photographs and selectable options for each listed item. Availability and prices can change, so the live product page and checkout should always be treated as the current source of order details.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {brands.map((brand) => (
            <article key={brand.name} className="border border-[#e9dfd8] bg-white p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-[#493638]">{brand.name}</h3>
              <p className="mt-3 text-sm leading-7 text-[#786e68]">{brand.description}</p>
              <Link href={brand.href} className="mt-5 inline-block text-xs text-[#765d55] underline underline-offset-4">Explore collection</Link>
            </article>
          ))}
        </div>
        <div className="mt-14 border-t border-[#eee5df] pt-10">
          <h2 className="font-serif text-2xl text-[#403331]">Our Style Journal</h2>
          <p className="mt-3 max-w-3xl text-sm leading-8 text-[#786e68]">The Style Journal shares practical clothing, jewellery, product-care and online-shopping guides. Articles are published under Styled By Womenzone and focus on clear, useful information. Product-specific details should always be checked against the current listing.</p>
          <div className="mt-6 flex flex-wrap gap-5 text-xs text-[#765d55]">
            <Link href="/blog" className="underline underline-offset-4">Read the Style Journal</Link>
            <Link href="/faq" className="underline underline-offset-4">Shopping FAQs</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
