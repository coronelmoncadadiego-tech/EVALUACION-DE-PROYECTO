-- Esquema inicial para Supabase/PostgreSQL.
-- Los aportes y archivos requieren un endpoint de servidor que valide
-- autorizaciones, permisos, tamaño, formato y consentimiento antes de guardar.

create extension if not exists pgcrypto;

create type public.resource_kind as enum (
  'Investigación',
  'Partitura',
  'Planimetría',
  'Reseña histórica'
);

create type public.submission_status as enum (
  'Pendiente',
  'Aprobado y publicado',
  'Rechazado'
);

create table public.dance_resources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  rhythm text not null,
  municipality text not null,
  kind public.resource_kind not null,
  author_attribution text not null,
  year smallint,
  excerpt text not null default '',
  historical_context text not null,
  symbolism text not null default '',
  movement_notes text not null default '',
  audio_storage_path text,
  document_storage_path text,
  social_url text,
  license text not null default 'CC BY-SA 4.0',
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index dance_resources_public_filters
  on public.dance_resources (status, municipality, rhythm, kind);

create table public.teaching_guides (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  grade_level text not null default '',
  duration text not null default '',
  storage_path text,
  license text not null default 'CC BY-SA 4.0',
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now()
);

create table public.contributions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  contributor_role text not null
    check (contributor_role in ('Sabedor', 'Investigador', 'Docente')),
  municipality text not null,
  title text not null,
  historical_evidence text not null,
  private_storage_path text,
  original_file_name text,
  declared_mime_type text,
  privacy_consent boolean not null default false
    check (privacy_consent),
  license_consent boolean not null default false
    check (license_consent),
  minors_authorization_declared boolean not null default false
    check (minors_authorization_declared),
  status public.submission_status not null default 'Pendiente',
  curator_notes text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.dance_resources enable row level security;
alter table public.teaching_guides enable row level security;
alter table public.contributions enable row level security;

create policy "Anyone can read published dance resources"
  on public.dance_resources for select
  to anon, authenticated
  using (status = 'published');

create policy "Anyone can read published teaching guides"
  on public.teaching_guides for select
  to anon, authenticated
  using (status = 'published');

-- No public SELECT/INSERT policies for contributions: these contain personal
-- data. A trusted server-side endpoint and authenticated curator policies
-- must be designed for the deployment's identity and retention model.
