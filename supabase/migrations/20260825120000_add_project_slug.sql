-- Adds a URL-friendly `slug` column to `projects` for the /projects/[slug]
-- detail pages. Run this once in the Supabase SQL editor (Dashboard → SQL
-- editor) or via `supabase db push`.

-- 1. Add the column (nullable so the backfill below can populate it).
alter table public.projects
  add column if not exists slug text;

-- 2. Backfill slugs from existing titles:
--    lowercase, replace any run of non-alphanumeric chars with a hyphen,
--    then trim leading/trailing hyphens.
update public.projects
set slug = trim(
  both '-' from regexp_replace(lower(coalesce(title, '')), '[^a-z0-9]+', '-', 'g')
)
where slug is null or slug = '';

-- 3. Fall back to the row id for any rows whose title produced an empty slug.
update public.projects
set slug = id::text
where slug is null or slug = '';

-- 4. De-duplicate: if two projects share a slug, append -2, -3, … to the extras.
with ranked as (
  select
    id,
    slug,
    row_number() over (partition by slug order by created_at, id) as rn
  from public.projects
)
update public.projects p
set slug = p.slug || '-' || ranked.rn
from ranked
where p.id = ranked.id
  and ranked.rn > 1;

-- 5. Enforce uniqueness + fast lookups by slug.
create unique index if not exists projects_slug_key
  on public.projects (slug);
