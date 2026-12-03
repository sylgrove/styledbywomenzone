-- SEO product copy refresh.
-- Run only as part of the approved SEO launch. Product IDs, prices, images,
-- availability, options, order records and publication status are unchanged.
update public.products
set description = case id
  when 'jahans-black-three-piece' then 'A black boutique-ready three-piece featuring colourful floral embroidery. The embroidered details add contrast against the black base. Review the product photographs for the full design before ordering.'
  when 'jahans-magenta-coord-set' then 'A magenta co-ord set featuring a tie-dye-inspired print. The coordinated colour and pattern create a distinctive everyday look. Refer to the product photographs for print placement and design details.'
  when 'jahans-maroon-three-piece' then 'A maroon boutique-ready three-piece featuring detailed embroidery and a mustard dupatta. The contrasting dupatta adds a warm colour accent. Review the product photographs for the full outfit design.'
  when 'jahans-floral-silk-three-piece' then 'A white and orange floral-printed silk three-piece. The bright floral pattern gives the design a fresh, expressive look. Check the product photographs for the print, colour and overall details.'
  when 'pretty-finds-glow-lip-gloss' then 'Beauty Glazed Glow Lip Gloss is listed in three shade options: 101 Rosy, 103 Cherry and 106 Chocolate. Select your preferred shade on the product page and review the listing details before adding it to your bag.'
  when 'pretty-finds-waterproof-kajal' then 'Beauty Glazed Waterproof Kajal Liner is available in Nude, Black, White and Blue options. Choose the shade shown on the product page and check the product packaging and printed information when your order arrives.'
  when 'pretty-finds-waterproof-lip-liner' then 'A waterproof, long-lasting Beauty Glazed lip liner from the Pretty Finds lip collection. Review the product photographs and listing details to confirm the item before placing your order.'
  when 'pretty-finds-boots-shower-gel' then 'Boots 3 in 1 Shower Gel, Bubble Bath and Shampoo in a 500ml size. The listing identifies the three product uses and bottle size; check the packaging and directions supplied with the product.'
  when 'pretty-finds-floral-nails' then 'Floral-inspired false nails featuring a decorative flower design. Review the product photographs to see the pattern and overall look before choosing this nail set.'
  when 'pretty-finds-maroon-nails' then 'Maroon false nails in a rich, solid colour style. Check the product photographs for the shade and design details before adding this set to your shopping bag.'
  when 'pretty-finds-rainbow-nails' then 'Rainbow-inspired false nails featuring a colourful design. Review the product photographs to see the colours and pattern details before ordering.'
  when 'pretty-finds-beauty-blender' then 'A soft beauty blender designed for makeup application. Review the product image and listing details to confirm the item you are selecting.'
  when 'pretty-finds-sun-bears-sunscreen' then 'Sun Bears Active Protect Cool Sunscreen, listed as SPF 50+ PA++++ in a 30g size. Check the packaging for ingredients, directions and product information before use.'
  when 'womenzone-cuff-bracelets' then 'Fashion cuff bracelets selected to add an elegant finishing detail to everyday outfits. Review the product photographs for the design and finish, and check the listing for any available product details before ordering.'
  when 'womenzone-green-stone-ring' then 'A Xuping adjustable ring featuring a green stone. The adjustable style and green stone are the key details shown in the listing; review the photographs for the design before ordering.'
  when 'womenzone-kashmiri-bangles' then 'Kashmiri-style adjustable bangles, sold as a pair. Check the product photographs for the design and review the listing details before adding the pair to your bag.'
  when 'womenzone-oxidised-ghungroo' then 'An oxidised-finish ghungroo bangle set with size options 2.6 and 2.8. Select the size that suits you on the product page and review the photographs for the design details.'
  when 'womenzone-pearl-ring' then 'A Xuping adjustable ring featuring a pearl detail. Review the product photographs for the design and check the listing information before placing your order.'
  when 'womenzone-xuping-adjustable-ring' then 'An adjustable ring from Xuping with a simple, versatile design. Review the product photographs for its appearance and check the listing details before ordering.'
  else description
end,
updated_at = now()
where id in (
  'jahans-black-three-piece',
  'jahans-magenta-coord-set',
  'jahans-maroon-three-piece',
  'jahans-floral-silk-three-piece',
  'pretty-finds-glow-lip-gloss',
  'pretty-finds-waterproof-kajal',
  'pretty-finds-waterproof-lip-liner',
  'pretty-finds-boots-shower-gel',
  'pretty-finds-floral-nails',
  'pretty-finds-maroon-nails',
  'pretty-finds-rainbow-nails',
  'pretty-finds-beauty-blender',
  'pretty-finds-sun-bears-sunscreen',
  'womenzone-cuff-bracelets',
  'womenzone-green-stone-ring',
  'womenzone-kashmiri-bangles',
  'womenzone-oxidised-ghungroo',
  'womenzone-pearl-ring',
  'womenzone-xuping-adjustable-ring'
);
