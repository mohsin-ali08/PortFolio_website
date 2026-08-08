# Portfolio

A modern portfolio site built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Supabase (Auth + Database + Storage).

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- A Supabase project (free tier works)
- An admin user created in Supabase Authentication (via the dashboard)

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root with the following variables:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

   | Variable                      | Where to find it                                                                 |
   | ----------------------------- | -------------------------------------------------------------------------------- |
   | `NEXT_PUBLIC_SUPABASE_URL`    | Supabase Dashboard → Project Settings → API                                      |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API → Publishable / anon key           |
   | `SUPABASE_SERVICE_ROLE_KEY`   | Supabase Dashboard → Project Settings → API → Service role key (secret)          |

   > **Security:** `.env.local` is already in `.gitignore` — never commit it. The service role key bypasses Row Level Security, so it must only ever be used server-side.

3. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Database Setup

Create the following tables in your Supabase project (SQL Editor):

```sql
create table if not exists profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text,
  bio text,
  location text,
  email text,
  phone text,
  github_url text,
  linkedin_url text,
  resume_url text,
  skills jsonb default '[]'::jsonb
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  tech_stack jsonb default '[]'::jsonb,
  image_url text,
  live_url text,
  github_url text,
  featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create table if not exists achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  date text,
  created_at timestamptz default now()
);

create table if not exists certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text,
  date text,
  credential_url text,
  created_at timestamptz default now()
);
```

## Admin Panel

- Login at `/admin/login` (uses Supabase Auth — email + password).
- Create your admin user in **Supabase Dashboard → Authentication → Users → Add user**.
- Admin routes (`/admin/*`) are protected by `middleware.ts`.

## Image Uploads

The project form uploads images to a Supabase Storage bucket named **`portfolio-images`**.

Create the bucket in **Supabase Dashboard → Storage → New bucket**:

- Name: `portfolio-images`
- Public bucket: **On**

Then run the following policies in **Supabase Dashboard → SQL Editor** so the admin can upload images:

```sql
-- Allow authenticated users to upload files
create policy "Allow authenticated uploads to portfolio-images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-images');

-- Allow authenticated users to update files
create policy "Allow authenticated updates to portfolio-images"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio-images');

-- Allow authenticated users to delete files
create policy "Allow authenticated deletes to portfolio-images"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-images');

-- Allow anyone to read files
create policy "Allow public reads from portfolio-images"
on storage.objects for select
to public
using (bucket_id = 'portfolio-images');
```

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # start production server
npm run lint     # run ESLint
```

## Deployment

Deploy to Vercel or any Node.js host. Set the same environment variables in your hosting platform's settings (Vercel → Project → Settings → Environment Variables).
