create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  category text not null default 'STYLE GUIDE',
  cover_image text not null default '',
  content_blocks jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  published_at timestamptz,
  reading_minutes integer not null default 1,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_posts_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint blog_posts_content_array check (jsonb_typeof(content_blocks) = 'array'),
  constraint blog_posts_reading_minutes check (reading_minutes between 1 and 60)
);

alter table public.blog_posts enable row level security;

grant select on public.blog_posts to anon, authenticated;
revoke insert, update, delete on public.blog_posts from anon, authenticated;

create policy "Public can read published blog posts"
  on public.blog_posts
  for select
  to anon, authenticated
  using (is_published = true);

create index if not exists idx_blog_posts_published_at
  on public.blog_posts (published_at desc)
  where is_published = true;

insert into storage.buckets (
  id, name, public, file_size_limit, allowed_mime_types
)
values (
  'blog-images',
  'blog-images',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
