-- Blog CMS authorization: only the existing admin account can manage posts
-- and upload, replace or delete objects in the blog-images bucket.

grant select, insert, update, delete on public.blog_posts to authenticated;

create policy "Admin can read all blog posts"
  on public.blog_posts
  for select
  to authenticated
  using ((select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com');

create policy "Admin can insert blog posts"
  on public.blog_posts
  for insert
  to authenticated
  with check ((select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com');

create policy "Admin can update blog posts"
  on public.blog_posts
  for update
  to authenticated
  using ((select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com')
  with check ((select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com');

create policy "Admin can delete blog posts"
  on public.blog_posts
  for delete
  to authenticated
  using ((select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com');

create policy "Admin can upload blog images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'blog-images'
    and (select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com'
  );

create policy "Admin can update blog images"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com'
  )
  with check (
    bucket_id = 'blog-images'
    and (select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com'
  );

create policy "Admin can delete blog images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'blog-images'
    and (select auth.jwt() ->> 'email') = 'canadacomplianceacademy@gmail.com'
  );
