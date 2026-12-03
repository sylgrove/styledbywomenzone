-- SEO metadata refresh for the existing published Style Journal.
-- Run only during the approved SEO launch. Article body text and publication
-- dates remain unchanged.
update public.blog_posts
set
  seo_title = case slug
    when 'how-to-care-for-artificial-jewellery' then 'How to Care for Artificial Jewellery: Cleaning & Storage'
    when 'everyday-modest-wardrobe-bangladesh' then 'Building an Everyday Modest Wardrobe in Bangladesh'
    when 'choosing-jewellery-for-your-outfit' then 'How to Choose Jewellery That Complements Your Outfit'
    when 'eid-outfit-ideas-bangladesh' then 'Eid Outfit Ideas in Bangladesh: Comfort & Styling'
    when 'eid-shopping-checklist-sylhet' then 'Eid Shopping in Sylhet: Outfit Planning Checklist'
    when 'choose-three-piece-online-bangladesh' then 'How to Choose a Three-Piece Set Online in Bangladesh'
    when 'how-to-style-kurtis' then 'How to Style Kurtis for Everyday and Festive Looks'
    when 'monsoon-clothing-jewellery-care-bangladesh' then 'Monsoon Care for Clothes & Fashion Jewellery in Bangladesh'
    when 'online-fashion-shopping-sylhet' then 'Online Fashion Shopping in Sylhet: What to Check'
    when 'sylhet-wedding-guest-outfit-guide' then 'Sylhet Wedding Guest Style: Outfit & Jewellery Guide'
    else seo_title
  end,
  seo_description = case slug
    when 'how-to-care-for-artificial-jewellery' then 'Learn how to care for artificial jewellery with simple tips for avoiding moisture, wiping pieces gently, protecting delicate finishes and storing accessories separately.'
    when 'everyday-modest-wardrobe-bangladesh' then 'Build a practical modest wardrobe in Bangladesh with versatile kurtis, comfortable silhouettes, useful layers and accessories that work across everyday occasions.'
    when 'choosing-jewellery-for-your-outfit' then 'Choose jewellery to suit your outfit by considering necklines, colour, occasion and visual balance, with practical ideas for everyday and festive styling.'
    when 'eid-outfit-ideas-bangladesh' then 'Explore Eid outfit ideas for Bangladesh, with practical advice on choosing comfortable clothing, balancing colours and finishing your look with jewellery and accessories.'
    when 'eid-shopping-checklist-sylhet' then 'Plan Eid shopping in Sylhet with a simple checklist for outfits, jewellery, fit, budget, online orders and delivery details before the celebrations.'
    when 'choose-three-piece-online-bangladesh' then 'Shopping for a three-piece set online in Bangladesh? Check included pieces, garment measurements, fabric details, product photos and delivery terms before ordering.'
    when 'how-to-style-kurtis' then 'Find practical ways to style kurtis for everyday, work and festive occasions with balanced trousers, dupattas, layers and accessories.'
    when 'monsoon-clothing-jewellery-care-bangladesh' then 'Protect clothes and fashion jewellery during Bangladesh’s monsoon season with careful drying, gentle cleaning and dry, separate storage.'
    when 'online-fashion-shopping-sylhet' then 'A practical guide to online fashion shopping in Sylhet, covering product details, jewellery measurements, delivery charges, store policies and address information.'
    when 'sylhet-wedding-guest-outfit-guide' then 'Plan a wedding guest outfit in Sylhet with ideas for coordinating clothing and jewellery, choosing comfortable footwear and checking order details ahead of time.'
    else seo_description
  end,
  updated_at = now()
where slug in (
  'how-to-care-for-artificial-jewellery',
  'everyday-modest-wardrobe-bangladesh',
  'choosing-jewellery-for-your-outfit',
  'eid-outfit-ideas-bangladesh',
  'eid-shopping-checklist-sylhet',
  'choose-three-piece-online-bangladesh',
  'how-to-style-kurtis',
  'monsoon-clothing-jewellery-care-bangladesh',
  'online-fashion-shopping-sylhet',
  'sylhet-wedding-guest-outfit-guide'
);
