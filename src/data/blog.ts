export type BlogSection = {
  heading: string;
  paragraphs: string[];
  tips?: string[];
};

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  publishedAt: string;
  readingTime: string;
  sections: BlogSection[];
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "how-to-style-kurtis",
    title: "How to Style Kurtis for Everyday and Festive Looks",
    excerpt: "A practical guide to pairing kurtis with the right bottoms, layers and accessories for different occasions.",
    category: "CLOTHING & STYLE",
    image: "/products/jahans-thread/black-three-piece.png",
    publishedAt: "2026-12-04",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Start with the occasion",
        paragraphs: [
          "A kurti can work for a relaxed day out, an office setting or a family celebration. Start by considering where you are going and how much movement the day involves. For everyday wear, breathable fabrics and comfortable cuts make it easier to feel at ease. For a dressier occasion, look for thoughtful details, richer colours or a more structured silhouette.",
          "The best outfit is one that feels comfortable as well as appropriate. You do not need a complicated combination to make a kurti look considered."
        ]
      },
      {
        heading: "Choose bottoms that balance the silhouette",
        paragraphs: [
          "Straight trousers or cigarette pants create a neat, streamlined look with many straight-cut kurtis. Wide-leg trousers and palazzos add movement and can work especially well with shorter or more fitted tops. Leggings offer a simple option for casual outfits, while a coordinated bottom can make a printed or embellished kurti feel more polished.",
          "Think about proportion: a loose, longer kurti often pairs naturally with a simpler bottom, while a shorter kurti gives you more room to experiment with volume."
        ]
      },
      {
        heading: "Use layers and accessories thoughtfully",
        paragraphs: [
          "A light dupatta can add colour and movement without making the outfit feel heavy. For a clean everyday look, let the fabric fall naturally over one shoulder. For a more formal appearance, arrange it neatly and choose a finish that complements the kurti.",
          "Keep accessories in balance with the outfit. Small earrings, a simple bracelet or a practical bag can finish a daytime look. For a celebration, you may choose a more noticeable pair of earrings or a statement piece, then keep the remaining accessories understated."
        ]
      },
      {
        heading: "A simple styling checklist",
        paragraphs: [
          "Before heading out, check that the colours work together, the fit allows you to move comfortably and the footwear suits the occasion. A coordinated outfit does not need every item to match exactly; repeating one colour or choosing complementary tones is often enough."
        ],
        tips: [
          "Everyday: a comfortable kurti, straight trousers and simple earrings.",
          "Work or study: a clean silhouette, practical footwear and minimal accessories.",
          "Festive: a detailed kurti, a well-arranged dupatta and one statement accessory."
        ]
      }
    ]
  },
  {
    slug: "how-to-care-for-artificial-jewellery",
    title: "A Simple Guide to Caring for Artificial Jewellery",
    excerpt: "Small habits that help keep fashion jewellery looking neat and ready to wear.",
    category: "JEWELLERY CARE",
    image: "/products/womenzone/cuff-bracelets.png",
    publishedAt: "2026-12-04",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Put jewellery on after getting ready",
        paragraphs: [
          "Perfume, hairspray, lotions and cosmetics can leave residue on jewellery finishes. Make your accessories one of the last things you put on when getting ready. This simple routine reduces unnecessary contact with products that may affect the surface over time.",
          "It is also best to remove fashion jewellery before bathing, swimming, exercising or doing household cleaning. Water, sweat and cleaning products can affect different materials in different ways."
        ]
      },
      {
        heading: "Wipe gently after each use",
        paragraphs: [
          "After wearing a piece, gently wipe it with a clean, soft and dry cloth. This helps remove fingerprints, skin oils and everyday residue. Avoid rough fabrics, abrasive pads and strong chemical cleaners unless the jewellery maker specifically recommends them.",
          "Do not assume every piece can be cleaned in the same way. Plated finishes, glued stones, pearls and decorative details may need especially gentle handling."
        ]
      },
      {
        heading: "Store pieces separately",
        paragraphs: [
          "Chains can tangle, and pieces stored together may rub against one another. Keep jewellery in separate pouches, small compartments or individual boxes. Fasten necklaces before storing them and lay delicate chains flat where possible.",
          "Choose a dry storage space away from direct sunlight, excess humidity and heat. Keeping pieces organised also makes it easier to find the accessory you want without handling the rest of your collection."
        ]
      },
      {
        heading: "Handle with care",
        paragraphs: [
          "Put jewellery on and take it off gently. Avoid pulling chains, bending delicate components or forcing clasps. If a stone or fitting becomes loose, stop wearing the piece until it can be checked; continued use may cause further damage.",
          "Care instructions can vary by material and finish, so follow any product-specific guidance supplied with your jewellery."
        ],
        tips: [
          "Keep jewellery away from water, perfume and household chemicals.",
          "Wipe with a soft, dry cloth after wearing.",
          "Store each piece separately in a cool, dry place.",
          "Handle clasps, chains and decorative details gently."
        ]
      }
    ]
  },
  {
    slug: "choosing-jewellery-for-your-outfit",
    title: "Choosing Jewellery to Complement Your Outfit",
    excerpt: "How to think about necklines, colour, occasion and visual balance when choosing accessories.",
    category: "STYLING GUIDE",
    image: "/products/womenzone/green-stone-ring.png",
    publishedAt: "2026-12-04",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Consider the neckline first",
        paragraphs: [
          "The neckline of an outfit can help guide your jewellery choice. A simple neckline gives a necklace room to stand out, while a detailed or embellished neckline may look better with earrings or a bracelet as the main accessory.",
          "For a high neckline, try focusing on earrings. With an open neckline, you can experiment with a shorter necklace or a delicate pendant. These are starting points rather than strict rules; personal preference and the shape of the outfit matter most."
        ]
      },
      {
        heading: "Think about colour and finish",
        paragraphs: [
          "You can create a coordinated look by repeating a colour from your outfit in a stone, bead or accessory detail. Alternatively, a contrasting colour can add interest when the rest of the outfit is relatively simple.",
          "Gold-tone and silver-tone finishes each create a different impression, but they do not need to be treated as rigid rules. Choose the finish you enjoy and consider how it works with the overall colour palette."
        ]
      },
      {
        heading: "Match the level of detail to the occasion",
        paragraphs: [
          "For everyday plans, lightweight pieces are often easy to wear and combine. For a celebration, you may prefer more noticeable earrings, a necklace or a coordinated set. Consider the length of the event and whether the pieces will remain comfortable throughout.",
          "If your clothing already includes heavy embroidery, sequins or a bold print, a simpler accessory can create balance. With a plain outfit, a more detailed piece can become the focal point."
        ]
      },
      {
        heading: "Choose one focal point",
        paragraphs: [
          "A useful styling approach is to choose one feature you want people to notice. It might be a pair of statement earrings, a pendant or a striking ring. The other pieces can then support that choice without competing for attention.",
          "Most importantly, jewellery should feel like an expression of your own style. Use these ideas as inspiration, then choose the pieces that make you feel comfortable and confident."
        ],
        tips: [
          "Detailed neckline: let earrings or a bracelet take the lead.",
          "Simple outfit: consider one statement accessory.",
          "Busy print: choose cleaner, more minimal jewellery.",
          "Long event: prioritise comfort and secure fittings."
        ]
      }
    ]
  }
];
