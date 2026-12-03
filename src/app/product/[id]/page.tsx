import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/product-details-client";
import {
  getPublishedProductById,
  getRelatedPublishedProducts,
} from "@/data/server-products";

type PageProps = { params: Promise<{ id: string }> };

const siteUrl = "https://www.styledbywomenzone.com";

const brandNames = {
  "jahans-thread": "Jahan's Thread",
  womenzone: "WomenZone",
  "pretty-finds": "Pretty Finds",
  shyamol: "Shyamol",
} as const;

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getPublishedProductById(id);

  if (!product) {
    return { title: "Product not found", robots: { index: false, follow: false } };
  }

  const description = product.description.trim()
    ? product.description.trim().slice(0, 160)
    : "Explore " + product.name + " from " + brandNames[product.brand] + " at Styled By Womenzone.";
  const productUrl = siteUrl + "/product/" + encodeURIComponent(product.id);
  const imageUrl = new URL(product.image, siteUrl).toString();

  return {
    title: product.name + " | " + brandNames[product.brand],
    description: description.length >= 110 ? description : `Shop ${product.name} from ${brandNames[product.brand]} at Styled By Womenzone in Bangladesh. ${description}`.slice(0, 160),
    alternates: { canonical: productUrl },
    openGraph: {
      type: "website",
      url: productUrl,
      title: product.name + " | " + brandNames[product.brand],
      description: description.length >= 110 ? description : `Shop ${product.name} from ${brandNames[product.brand]} at Styled By Womenzone in Bangladesh. ${description}`.slice(0, 160),
      images: [{ url: imageUrl, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getPublishedProductById(id);

  if (!product) notFound();

  const relatedProducts = await getRelatedPublishedProducts(product.brand, product.id);
  const productUrl = siteUrl + "/product/" + encodeURIComponent(product.id);
  const imageUrl = new URL(product.image, siteUrl).toString();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": productUrl + "#product",
        name: product.name,
        description: product.description,
        image: [imageUrl],
        sku: product.id,
        category: product.category,
        brand: { "@type": "Brand", name: brandNames[product.brand] },
        offers: {
          "@type": "Offer",
          url: productUrl,
          priceCurrency: "BDT",
          price: product.price,
          availability: product.available
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          seller: { "@id": siteUrl + "/#organization" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: brandNames[product.brand], item: siteUrl + "/" + product.brand },
          { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
        ],
      },
    ],
  };

  return (
    <>
      <ProductDetailsClient product={product} relatedProducts={relatedProducts} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
