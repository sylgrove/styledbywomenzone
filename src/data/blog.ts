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
    slug: "eid-outfit-ideas-bangladesh",
    title: "Eid Outfit Ideas in Bangladesh: Comfort, Colour and Finishing Touches",
    excerpt: "Plan an Eid look that feels special and comfortable, from choosing your outfit to balancing jewellery and accessories.",
    category: "BANGLADESH STYLE",
    image: "/products/jahans-thread/black-three-piece.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Plan around how you will spend the day",
        paragraphs: [
          "Eid can involve several different moments: getting ready for prayers, meeting relatives, visiting friends or attending an evening gathering. Think about your plans before choosing an outfit. A look that is comfortable for a long day may be different from something you would choose for a short dinner or a more formal invitation.",
          "You do not need a separate outfit for every visit. A well-chosen three-piece, kurti or other favourite outfit can be styled in different ways with a change of dupatta, jewellery or footwear."
        ]
      },
      {
        heading: "Choose fabric and fit before the details",
        paragraphs: [
          "For warm conditions, many people prefer outfits that feel light and allow movement. Check the fabric information, lining, thickness and care instructions rather than relying on a product name alone. If you are shopping online, look for close-up photographs and ask the seller about any detail that is not clear.",
          "Pay attention to garment measurements as well as the size label. Chest, length and sleeve measurements can help you judge how a particular design may fit."
        ]
      },
      {
        heading: "Build a balanced colour palette",
        paragraphs: [
          "You can create a coordinated look by repeating one colour from your outfit in your footwear, bag or jewellery. Soft neutrals can make a detailed outfit feel calmer, while a brighter accessory can add interest to a simpler look.",
          "If your outfit already has embroidery, prints or embellishment, let one accessory take the lead. With a plain outfit, a statement earring, bracelet or necklace can become the focal point."
        ]
      },
      {
        heading: "Finish with comfort in mind",
        paragraphs: [
          "Try the complete outfit before the occasion, including the shoes and any layers. Check that you can sit, walk and move comfortably, and make sure jewellery clasps feel secure. A thoughtful Eid look should feel like your own style, not a costume you have to manage all day."
        ],
        tips: [
          "Choose the outfit based on the day's plans.",
          "Check fabric details and measurements before ordering.",
          "Coordinate one or two colours instead of matching everything.",
          "Wear comfortable footwear and secure accessories."
        ]
      }
    ]
  },
  {
    slug: "choose-three-piece-online-bangladesh",
    title: "How to Choose a Three-Piece Set Online in Bangladesh",
    excerpt: "A practical checklist for checking fabric, measurements, included pieces, product photos and ordering details before you buy.",
    category: "BANGLADESH BUYING GUIDE",
    image: "/products/jahans-thread/floral-silk-three-piece.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Confirm exactly what is included",
        paragraphs: [
          "A three-piece listing should make it clear which pieces are included. Check whether the set contains the main kameez, bottom and dupatta, and whether any pictured accessory is only for styling. Do not assume that every item in a photograph is part of the purchase.",
          "Read the product description carefully. If the listing does not explain the components, ask the seller to confirm before placing the order."
        ]
      },
      {
        heading: "Look beyond the size name",
        paragraphs: [
          "Small, medium and large are not identical across every seller or design. Look for garment measurements such as chest, length, sleeve and trouser length. Compare those numbers with an outfit you already own that fits comfortably.",
          "Also check whether the fabric has stretch, whether the cut is straight or relaxed, and whether the garment is lined. These details can affect how the set feels and falls."
        ]
      },
      {
        heading: "Assess fabric and colour from the listing",
        paragraphs: [
          "Look for the fabric composition, texture and care instructions. A close-up photograph can help you understand the weave or surface finish, while a full-length image helps you see the overall design. Screens and lighting can change how colours appear, so use more than one photograph where possible.",
          "If fabric type, transparency or lining is not stated, ask for clarification. A product image alone cannot confirm how a garment will feel or behave after washing."
        ]
      },
      {
        heading: "Check the full order details",
        paragraphs: [
          "Before confirming an online order in Bangladesh, review the listed price, delivery charge, payment options and the seller's exchange or return terms. Make sure your contact number and delivery address are accurate. Keep the order confirmation so you can refer to the selected design and options later.",
          "A few minutes spent checking details can prevent disappointment and make online clothing shopping more straightforward."
        ],
        tips: [
          "Confirm all three pieces and any included accessories.",
          "Compare measurements with a garment you already own.",
          "Check fabric, lining, close-up photos and care details.",
          "Read the seller's delivery and exchange terms before ordering."
        ]
      }
    ]
  },
  {
    slug: "monsoon-clothing-jewellery-care-bangladesh",
    title: "Monsoon Care for Clothes and Fashion Jewellery in Bangladesh",
    excerpt: "Simple habits for drying, storing and looking after outfits and accessories during rainy, humid days.",
    category: "BANGLADESH CARE GUIDE",
    image: "/products/womenzone/cuff-bracelets.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Let clothing dry fully before storing",
        paragraphs: [
          "During rainy and humid periods, clothes may take longer to dry. Make sure an outfit is completely dry before putting it away. Storing slightly damp fabric can lead to unpleasant odours and may damage delicate materials over time.",
          "After coming home in wet weather, separate damp clothing from dry items. Follow the care label for washing and drying, especially for embroidered, embellished or delicate pieces."
        ]
      },
      {
        heading: "Protect accessories from moisture",
        paragraphs: [
          "Fashion jewellery can be affected by moisture, sweat, perfume and cosmetics. Remove accessories before bathing, swimming, exercising or doing household cleaning. After wearing, wipe each piece gently with a clean, soft and dry cloth.",
          "Avoid using strong cleaners or soaking jewellery unless the maker specifically recommends that method. Plated surfaces, glued stones and decorative details can require gentle handling."
        ]
      },
      {
        heading: "Store pieces with a little space",
        paragraphs: [
          "Keep jewellery in separate pouches or compartments so chains do not tangle and pieces do not rub against one another. Choose a dry storage area away from direct sunlight and excess humidity. A closed box is useful, but only put items away when they are dry.",
          "For clothing, leave enough space between garments for air to circulate and avoid packing freshly worn items straight back into a wardrobe."
        ]
      },
      {
        heading: "Make a quick care routine",
        paragraphs: [
          "A small routine after each wear is easier than trying to clean or repair several items at once. Check clasps, buttons and embellishments before wearing a favourite piece again. If something feels loose or damaged, set it aside until it can be repaired."
        ],
        tips: [
          "Dry clothes completely before folding or hanging them away.",
          "Wipe fashion jewellery with a soft, dry cloth after wearing.",
          "Keep accessories in separate, dry compartments.",
          "Follow the care label and product-specific instructions."
        ]
      }
    ]
  },
  {
    slug: "everyday-modest-wardrobe-bangladesh",
    title: "Building an Everyday Modest Wardrobe in Bangladesh",
    excerpt: "Create easy outfit combinations with versatile kurtis, relaxed silhouettes, useful layers and accessories you will reach for often.",
    category: "BANGLADESH STYLE",
    image: "/products/jahans-thread/magenta-coord-set.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Start with pieces that work more than once",
        paragraphs: [
          "An everyday wardrobe does not need to be large. Begin with a few kurtis, long tops or coordinated sets that you feel comfortable wearing in different settings. Choose colours that work with more than one bottom, so you can create several outfits without buying a completely new look each time.",
          "Think about your real routine: study, work, errands, family visits or time with friends. The best basic pieces are the ones that suit the places you actually go."
        ]
      },
      {
        heading: "Choose relaxed fits and practical fabrics",
        paragraphs: [
          "A modest outfit can be styled in many ways, from straight-cut kurtis with trousers to longer tops with wide-leg bottoms. Look for a silhouette that allows easy movement and feels right for you. Fabric weight, lining and ventilation matter, especially when you will be wearing an outfit for several hours.",
          "When buying online, check actual garment measurements and fabric details. A size label by itself is not enough to judge fit."
        ]
      },
      {
        heading: "Use layers without making the outfit complicated",
        paragraphs: [
          "A dupatta, light outer layer or scarf can change the look of a simple outfit. Choose a layer that complements the base colour and can be arranged comfortably. For a busy print, a plain layer can create balance; for a plain outfit, a patterned layer can add interest.",
          "Keep the rest of the accessories simple if you want an easy everyday combination."
        ]
      },
      {
        heading: "Make a small outfit formula",
        paragraphs: [
          "Try creating two or three combinations from the pieces you already own. For example, pair one neutral bottom with several kurtis, then use a different dupatta or jewellery choice to change the mood. Take note of combinations you enjoy so getting dressed becomes easier.",
          "Personal style is not about following a fixed rule. It is about choosing pieces that suit your comfort, routine and preferences."
        ],
        tips: [
          "Choose versatile colours that coordinate easily.",
          "Prioritise comfort, fit and fabric details.",
          "Use a dupatta or light layer to vary a simple look.",
          "Select accessories that feel practical for your day."
        ]
      }
    ]
  },
  {
    slug: "sylhet-wedding-guest-outfit-guide",
    title: "Sylhet Wedding Guest Style: Outfits and Jewellery That Work Together",
    excerpt: "A local-minded guide to choosing a wedding guest outfit, coordinating jewellery and planning for different events in Sylhet.",
    category: "SYLHET STYLE GUIDE",
    image: "/products/womenzone/green-stone-ring.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Choose for the event, not just the photograph",
        paragraphs: [
          "A wedding celebration may include more than one gathering, and each invitation can have a different level of formality. Before choosing an outfit, check the event time, venue and any dress guidance from the hosts. A daytime family event may call for a lighter, easier-to-wear look, while an evening reception may suit a more detailed outfit.",
          "For celebrations in Sylhet, think about how you will travel between locations and how long you expect to be on your feet. Comfort is part of looking polished."
        ]
      },
      {
        heading: "Coordinate the outfit and jewellery",
        paragraphs: [
          "A saree, salwar kameez or three-piece can each make a lovely wedding guest outfit. Let the design and colour of the clothing guide your accessories. With a heavily embellished neckline, earrings or a bracelet may be enough. With a simpler outfit, a necklace or a more noticeable pair of earrings can add a focal point.",
          "You do not need every accessory to match exactly. Repeating one colour or choosing a complementary metal tone can create a balanced combination."
        ]
      },
      {
        heading: "Keep practical details in mind",
        paragraphs: [
          "Choose footwear that suits the venue and will remain comfortable throughout the event. Check that jewellery fastenings are secure and that a dupatta or scarf can be arranged without constant adjustment. If you are attending several functions, consider reusing one favourite accessory with different outfits.",
          "If ordering clothing or jewellery online for a wedding, allow time to confirm measurements, options and delivery details before the event date. Avoid assuming that a listed size will fit without checking."
        ]
      },
      {
        heading: "Create one look at a time",
        paragraphs: [
          "Lay out the full outfit, including footwear, bag and jewellery, before the event. Take a quick photograph to see whether one element feels too dominant. If the look feels busy, remove one accessory; if it feels too plain, add one considered detail.",
          "The goal is to feel comfortable celebrating with family and friends while wearing something that reflects your own style."
        ],
        tips: [
          "Check the invitation, event time and venue first.",
          "Choose one statement accessory and keep the rest balanced.",
          "Prioritise comfortable footwear for long gatherings.",
          "Order well ahead and verify fit and delivery details."
        ]
      }
    ]
  },
  {
    slug: "eid-shopping-checklist-sylhet",
    title: "Eid Shopping in Sylhet: A Practical Outfit-Planning Checklist",
    excerpt: "Plan clothing, jewellery and accessories before Eid visits and gatherings, whether you shop locally or order online.",
    category: "SYLHET EID GUIDE",
    image: "/products/jahans-thread/floral-silk-three-piece.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "List the occasions you are dressing for",
        paragraphs: [
          "Before buying anything, write down the occasions you expect to attend during Eid. You may want one comfortable outfit for daytime visits and another look for a more formal gathering. Planning by occasion helps you avoid buying several pieces that all serve the same purpose.",
          "If you are comparing options around Zindabazar or browsing online from another part of Sylhet, use the same checklist: occasion, comfort, fit, budget and how each piece works with items you already own."
        ]
      },
      {
        heading: "Build outfits around a few useful pieces",
        paragraphs: [
          "A favourite kurti, three-piece or other versatile outfit can be styled with a different dupatta, bag or jewellery choice. Select one or two colours that work across your planned outfits. This gives you flexibility without needing a completely new combination for every visit.",
          "For daytime plans, think about how comfortable the fabric and fit will feel. For evening events, you may prefer a more detailed outfit or a statement accessory."
        ]
      },
      {
        heading: "Check online orders carefully",
        paragraphs: [
          "When ordering from a fashion website, read the full description and confirm which pieces are included. Review measurements, fabric details, product photographs, price and delivery charge. Make sure the seller's available payment and exchange terms are clear before confirming.",
          "Enter your full address in Sylhet, including area, road, house or building details and a useful landmark where appropriate. Provide a phone number that the courier can reach."
        ]
      },
      {
        heading: "Leave room for the unexpected",
        paragraphs: [
          "Avoid leaving size-specific or occasion-critical purchases until the last moment. Give yourself time to ask questions about a product and check the order confirmation. Keep a simple backup outfit ready from your existing wardrobe in case plans change.",
          "Eid preparation should make the celebrations easier, not add unnecessary pressure. Choose pieces you enjoy and can wear again."
        ],
        tips: [
          "Plan outfits around the occasions you will attend.",
          "Reuse versatile clothing with different accessories.",
          "Confirm measurements, fabric, payment and delivery details.",
          "Keep your address and phone number complete and accurate."
        ]
      }
    ]
  },
  {
    slug: "online-fashion-shopping-sylhet",
    title: "Online Fashion Shopping in Sylhet: What to Check Before You Order",
    excerpt: "A straightforward checklist for Sylhet shoppers comparing clothing and jewellery online, from product details to delivery information.",
    category: "SYLHET ONLINE SHOPPING",
    image: "/products/womenzone/cuff-bracelets.png",
    publishedAt: "2026-12-04",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Read the product page like a checklist",
        paragraphs: [
          "Start with the product name, description, price and photographs. For clothing, look for fabric composition, garment measurements, included pieces and care instructions. For jewellery, check the finish, size or length where relevant, fastening details and any care guidance.",
          "If a detail matters to your decision but is not shown, contact the seller before ordering. Do not rely on assumptions based on a single styled photograph."
        ]
      },
      {
        heading: "Check the final cost and store policies",
        paragraphs: [
          "Review the delivery charge and the payment options shown at checkout. Read the store's exchange, return and cancellation terms before you place the order, especially for size-sensitive clothing or delicate accessories. Policies can differ between sellers, so do not assume one store follows another store's rules.",
          "Keep the order confirmation and any messages that record the selected product, colour or size."
        ]
      },
      {
        heading: "Enter a complete Sylhet delivery address",
        paragraphs: [
          "A clear address helps the delivery process. Include your district, area or neighbourhood, road, house or building number and a nearby landmark where useful. Double-check the phone number and make sure it is active so the courier can contact you if clarification is needed.",
          "If you live outside the main city area, make the locality and any relevant directions especially clear. Check the seller's stated delivery coverage rather than assuming every location is served."
        ]
      },
      {
        heading: "Check the parcel when it arrives",
        paragraphs: [
          "Follow the seller's instructions for receiving and checking an order. Compare the delivered items with your confirmation and contact the seller promptly if something is missing, incorrect or damaged. Keep the packaging and order details until you are satisfied that everything is in order.",
          "A reliable online shopping experience starts with clear product information and continues with careful communication from order to delivery."
        ],
        tips: [
          "Check measurements, fabric or jewellery details before paying.",
          "Review the actual delivery charge and store policies.",
          "Write a full Sylhet address and reachable phone number.",
          "Keep the order confirmation until the parcel is checked."
        ]
      }
    ]
  },
  {
    slug: "how-to-style-kurtis",
    title: "How to Style Kurtis for Everyday and Festive Looks",
    excerpt: "A practical guide to pairing kurtis with the right bottoms, layers and accessories for different occasions.",
    category: "CLOTHING & STYLE",
    image: "/products/jahans-thread/black-three-piece.png",
    publishedAt: "2026-12-04",
    readingTime: "2 min read",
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
    readingTime: "2 min read",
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
    readingTime: "2 min read",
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
