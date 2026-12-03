import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://www.styledbywomenzone.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shop Women's Fashion & Jewellery in Bangladesh | Styled By Womenzone",
    template: "%s | Styled By Womenzone",
  },
  description:
    "Shop women's clothing, jewellery, accessories, beauty favourites and handcrafted finds in Bangladesh. Explore Jahan's Thread, WomenZone, Pretty Finds and Shyamol.",
  applicationName: "Styled By Womenzone",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Styled By Womenzone",
    title: "Shop Women's Fashion & Jewellery in Bangladesh | Styled By Womenzone",
    description:
      "Discover women's clothing, jewellery, accessories and handcrafted finds from four distinctive collections.",
    locale: "en_BD",
  },
  twitter: {
    card: "summary_large_image",
    title: "Styled By Womenzone",
    description:
      "Women's clothing, jewellery, accessories, beauty favourites and handcrafted finds in Bangladesh.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
