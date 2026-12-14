# FARMCAST EA Regional Platform

This directory contains the new Next.js application being developed separately from the current production website.

## Safety and deployment

- The existing production site remains on the repository root and is not replaced by this application.
- Develop this application on the `regional-platform-foundation` branch.
- Deploy it to a separate Vercel project with the Root Directory set to `platform`.
- Do not assign `farmcastea.com` to the new project until authentication, existing API integrations, redirects, data access and mobile behaviour have been tested.
- Never place Supabase service-role/secret keys or Gemini/Telegram secrets in browser code or `NEXT_PUBLIC_*` variables.

## Local development

From this directory:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Environment variables for the integration phase

The existing project currently uses Vite-prefixed public Supabase settings. The Next.js client integration will use:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or the current Supabase publishable key)

Server-only credentials will use non-public environment variables and must never be exposed to the browser. Confirm the actual Vercel environment variable names before wiring authentication.

## Current milestone

The responsive Next.js shell and regional product overview are in place. This page is a platform foundation, not yet a live authenticated dashboard. The next milestone is Supabase SSR authentication, protected workspaces and role checks using the existing database policies.

## Security baseline

- Supabase SSR cookies are refreshed in Next.js middleware.
- Protected workspace routes verify the user on the server with `auth.getUser()`.
- Database access uses the Supabase publishable key and existing Row Level Security policies.
- Signup passes a Cloudflare Turnstile token to Supabase Auth; the server action rejects missing tokens.
- The application does not use a service-role key in browser code.
- Security response headers are configured in `next.config.ts`.
- Before email-confirmation testing, add `https://farmcastea-regional-platform.vercel.app/auth/callback` to Supabase Auth's allowed redirect URLs (or allow `https://farmcastea-regional-platform.vercel.app/**`).
- Set `NEXT_PUBLIC_SITE_URL=https://farmcastea-regional-platform.vercel.app` in Vercel. The production FARMCAST EA domain is not attached to this project.

## Environment template

See `.env.example`. Use a Supabase publishable key, not a service-role secret.
