export type Profile = {
  id: string;
  name: string;
  avatar_url: string | null;
  tagline: string | null;
  bio: string | null;
  location: string | null;
  email: string | null;
  phone: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  resume_url: string | null;
  skills: string[];
};

export type Project = {
  id: string;
  slug: string | null;
  title: string;
  description: string;
  tech_stack: string[];
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string | null;
  date: string | null;
  created_at: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string | null;
  date: string | null;
  credential_url: string | null;
  created_at: string;
};
