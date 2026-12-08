import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://www.styledbywomenzone.com";
const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const hasValidGoogleAnalyticsId = /^G-[A-Z0-9]+$/i.test(googleAnalyticsId);

const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl + "/#organization",
      name: "Styled By Womenzone",
      url: siteUrl,
      logo: siteUrl + "/logos/styledbywomenzone.png",
      description:
        "A Bangladesh-based online store for women's clothing, jewellery, accessories, beauty finds and handcrafted collections.",
      areaServed: {
        "@type": "Country",
        name: "Bangladesh",
      },
      knowsAbout: [
        "Women’s clothing and three-piece outfits",
        "Fashion jewellery and accessories",
        "Beauty products and everyday essentials",
        "Handcrafted and designer products",
        "Online shopping in Bangladesh",
      ],
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl,
      name: "Styled By Womenzone",
      publisher: {
        "@id": siteUrl + "/#organization",
      },
      inLanguage: "en-BD",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shop Women's Fashion & Jewellery in Bangladesh",
    template: "%s | Styled By Womenzone",
  },
  description:
    "Shop women's clothing, jewellery, accessories, beauty favourites and handcrafted finds in Bangladesh. Explore Jahan's Thread, WomenZone, Pretty Finds and Shyamol.",
  applicationName: "Styled By Womenzone",
  icons: {
    icon: "/logos/styledbywomenzone.png",
    shortcut: "/logos/styledbywomenzone.png",
    apple: "/logos/styledbywomenzone.png",
  },
  openGraph: {
    type: "website",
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
      <body className="min-h-screen antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        {hasValidGoogleAnalyticsId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
