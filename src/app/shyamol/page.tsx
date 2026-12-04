import type { Metadata } from "next";
import ShyamolStorefront from "@/components/shyamol-storefront";
import { getPublishedProductsByBrand } from "@/data/server-products";

export const metadata: Metadata = {
  title: "Handcrafted & Designer Finds | Shyamol",
  description:
    "Explore Shyamol, the handcrafted and designer collection within Styled By Womenzone, celebrating artistic details and thoughtful design.",
  alternates: { canonical: "/shyamol" },
  openGraph: {
    type: "website",
    title: "Handcrafted & Designer Finds | Shyamol",
    description:
      "Discover handcrafted and designer pieces from Shyamol at Styled By Womenzone.",
  },
};

export const dynamic = "force-dynamic";

export default async function ShyamolPage() {
  const initialProducts = await getPublishedProductsByBrand("shyamol");
  return <ShyamolStorefront initialProducts={initialProducts} />;
}
