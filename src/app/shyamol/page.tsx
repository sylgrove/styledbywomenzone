import type { Metadata } from "next";
import ShyamolStorefront from "@/components/shyamol-storefront";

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

export default function ShyamolPage() {
  return <ShyamolStorefront />;
}
