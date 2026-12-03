import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Shopping FAQs | Styled By Womenzone Bangladesh",
  description: "Find clear answers about shopping at Styled By Womenzone, our four collections, ordering, Cash on Delivery, and delivery charges in Bangladesh.",
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    title: "Shopping FAQs | Styled By Womenzone",
    description: "Answers about products, ordering, payment and delivery charges at Styled By Womenzone in Bangladesh.",
  },
};

const faqs = [
  { question: "What is Styled By Womenzone?", answer: "Styled By Womenzone is an online shopping destination in Bangladesh bringing together four collections: Jahan's Thread for women's clothing, WomenZone for fashion jewellery, Pretty Finds for accessories and beauty products, and Shyamol for handcrafted and designer pieces." },
  { question: "How do I place an order?", answer: "Open a product page, review its description and available options, choose the quantity, and add it to your bag. Continue to checkout, enter your contact and delivery details, review the order total, and submit your order." },
  { question: "Which payment method can I use?", answer: "Cash on Delivery is the payment method currently offered at checkout. You can review the payment option before submitting your order." },
  { question: "How much is delivery?", answer: "The checkout currently displays a delivery charge of ৳80 for deliveries inside Dhaka and ৳130 for deliveries outside Dhaka. The applicable charge is included in the order total before you place the order." },
  { question: "Can I choose a colour, shade or size?", answer: "Some products show selectable options on their product page, such as shades or bangle sizes. If options are displayed, select one before adding the product to your bag. Products without selectable options can be added directly." },
  { question: "What if a product is out of stock?", answer: "Products marked out of stock cannot be added to your bag. Availability can change, so check the product page for the latest status before ordering." },
  { question: "Can I order from outside Dhaka?", answer: "The checkout includes an outside-Dhaka delivery option and displays the applicable delivery charge before order submission. Enter your full address and a reachable phone number so the delivery details are clear." },
  { question: "Where can I read styling and shopping guides?", answer: "Visit the Style Journal for practical clothing, jewellery, care and online-shopping guides written for readers in Bangladesh and Sylhet." },
];

export default function FAQPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-[#fffdfa] text-[#292321]">
      <SiteHeader />
      <section className="bg-[#f8f1ec] px-5 py-16 text-center sm:py-20">
        <p className="text-[10px] tracking-[4px] text-[#a17b72]">HELPFUL SHOPPING INFORMATION</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-[#3f302e] sm:text-6xl">Frequently asked questions</h1>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#82766e]">Straightforward answers about shopping, products, payment and delivery at Styled By Womenzone in Bangladesh.</p>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="divide-y divide-[#e9dfd8] border-y border-[#e9dfd8]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg text-[#493638] marker:content-none sm:text-xl">
                {faq.question}
                <span aria-hidden="true" className="text-xl text-[#a47777] transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pt-4 text-sm leading-8 text-[#786e68]">{faq.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 border border-[#e9dfd8] bg-[#faf6f1] p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#403331]">Still exploring?</h2>
          <p className="mt-3 text-sm leading-7 text-[#786e68]">Browse the collections or read the Style Journal for more practical shopping and styling ideas.</p>
          <div className="mt-5 flex flex-wrap gap-5 text-xs text-[#765d55]">
            <Link href="/" className="underline underline-offset-4">Explore all collections</Link>
            <Link href="/blog" className="underline underline-offset-4">Read the Style Journal</Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </main>
  );
}
