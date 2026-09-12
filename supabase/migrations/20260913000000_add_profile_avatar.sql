-- Adds an `avatar_url` column to `profile` for the profile picture shown in
-- the public profile sidebar. Stores a Supabase Storage public URL (the
-- `portfolio-images` bucket). Run once in the Supabase SQL editor
-- (Dashboard → SQL editor) or via `supabase db push`.

alter table public.profile
  add column if not exists avatar_url text;