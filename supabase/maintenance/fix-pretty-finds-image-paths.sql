-- Repair the two Pretty Finds products that reference obsolete image paths.
-- Run in Supabase SQL Editor if the product records have not already been corrected.

begin;

update public.products
set image = '/products/pretty-finds/maroon-false-nails.png',
    updated_at = now()
where id = 'pretty-finds-maroon-nails'
  and brand = 'pretty-finds'
  and name = 'Maroon False Nails';

update public.products
set image = '/products/pretty-finds/floral-false-nails.png',
    updated_at = now()
where id = 'pretty-finds-floral-nails'
  and brand = 'pretty-finds'
  and name = 'Floral False Nails';

-- Verify both saved image paths.
select id, name, image
from public.products
where id in ('pretty-finds-maroon-nails', 'pretty-finds-floral-nails')
order by id;

commit;
