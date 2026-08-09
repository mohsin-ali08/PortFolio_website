# Portfolio

A modern, fully responsive personal portfolio website built with Next.js and Supabase.

## 📖 About

This is a clean, feature-rich portfolio site that showcases my projects, skills, achievements, and certifications. It includes a custom admin panel for managing content through a full CRUD interface, a polished dark/light theme, and smooth animations — all backed by Supabase for authentication, database, and file storage.

## ✨ Features

- **Fully responsive** — works beautifully on mobile, tablet, and desktop
- **Dark / light theme** — toggleable via `next-themes`, persists across visits
- **Admin panel** at `/admin` — password-protected with Supabase Auth
- **Full CRUD** for projects, achievements, certifications, and profile
- **Image uploads** to Supabase Storage
- **Smooth animations** with Framer Motion
- **Resume download** from the profile section
- **SEO-friendly** server components and static rendering
- **Custom 404 & offline pages** matching the site theme
- **Live search / filtering** on projects

## 🛠 Tech Stack

- [Next.js](https://nextjs.org) 14 (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Framer Motion](https://www.framer.com/motion/) (`motion`)
- [Supabase](https://supabase.com) — Auth, Database, Storage
- [next-themes](https://github.com/pacocoursey/next-themes) for theming

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm
- A [Supabase](https://supabase.com) project (free tier works)

### Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/mohsin-ali08/PortFolio_website.git
   cd PortFolio_website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   ```

   | Variable                      | Where to find it                                                                 |
   | ----------------------------- | -------------------------------------------------------------------------------- |
   | `NEXT_PUBLIC_SUPABASE_URL`    | Supabase Dashboard → Project Settings → API                                      |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API → Publishable / anon key           |
   | `SUPABASE_SERVICE_ROLE_KEY`   | Supabase Dashboard → Project Settings → API → Service role key (secret)          |

   > **Security:** `.env.local` is gitignored — never commit it. The service role key bypasses Row Level Security and must only ever be used server-side.

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Database Setup

Run the SQL in [`docs` / the SQL editor](https://supabase.com/dashboard) to create the `profile`, `projects`, `achievements`, and `certifications` tables, plus a public Storage bucket `portfolio-images`. See the previous README section in your Supabase setup notes, or recreate via the Supabase dashboard.

## 📂 Folder Structure

```
├── app/              # App Router pages & routes
│   ├── (site)/       # Public pages (home, about, projects, contact)
│   ├── admin/        # Admin panel (protected) + login
│   └── offline/      # Offline page
├── components/       # UI, layout, and section components
│   ├── admin/        # Admin panel components
│   ├── sections/     # Page section components
│   ├── skeleton/     # Loading skeletons
│   └── ui/           # shadcn/ui components
├── lib/              # Supabase clients, data access, and types
└── public/           # Static assets (icons, resume, images)
```

## 🔗 Live Demo

Add your live URL here after deploying:

**[https://your-portfolio.vercel.app](https://your-portfolio.vercel.app)**

## 👤 Author

**Mohsin Ali**

- GitHub: [github.com/mohsin-ali08](https://github.com/mohsin-ali08)
- LinkedIn: [linkedin.com/in/mohsin-ali08](https://linkedin.com/in/mohsin-ali08)
