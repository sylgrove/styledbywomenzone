import type { Metadata } from "next";
import BrandStorefront, { type BrandConfig } from "@/components/brand-storefront";
import { getPublishedProductsByBrand } from "@/data/server-products";

const config: BrandConfig = {
  brand: "jahans-thread",
  name: "Jahan's Thread",
  categoryLabel: "Women's clothing and fashion",
  logo: "/logos/jahans-thread.png",
  announcement: "JAHAN'S THREAD · EVERYDAY ELEGANCE, THOUGHTFULLY CURATED",
  eyebrow: "WOMEN'S FASHION · EVERYDAY TO OCCASION",
  headline: "Style that feels like your own.",
  intro: "Discover thoughtfully selected clothing, from elegant three-piece sets to expressive everyday styles. Explore the collection and find a piece that feels right for you.",
  storyHeading: "A little elegance in every detail.",
  story: "Jahan's Thread is the fashion destination within Styled By Womenzone. Our collection brings together feminine silhouettes, considered details and versatile styles for different moments and moods.",
  pageBackground: "bg-[#fffdfa]",
  heroBackground: "bg-[#f6e9e8]",
  accent: "bg-[#895d60]",
  button: "bg-[#493638]",
  cardBackground: "bg-[#fbf5f2]",
};

export const dynamic = "force-dynamic";

export default async function JahansThreadPage() {
  const initialProducts = await getPublishedProductsByBrand("jahans-thread");
  return <BrandStorefront config={config} initialProducts={initialProducts} />;
}

export const metadata: Metadata = {
  title: "Women's Clothing & Fashion | Jahan's Thread",
  description: "Explore women's clothing from Jahan's Thread at Styled By Womenzone. Discover thoughtfully selected three-piece sets and everyday fashion styles in Bangladesh.",
  alternates: { canonical: "/jahans-thread" },
  openGraph: {
    type: "website",
    title: "Women's Clothing & Fashion | Jahan's Thread",
    description: "Explore women's clothing from Jahan's Thread at Styled By Womenzone. Discover thoughtfully selected three-piece sets and everyday fashion styles in Bangladesh.",
  },
};
