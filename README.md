# crenovix — agency website

Static site (`index.html`, `style.css`, `script.js`) with GSAP + Locomotive Scroll
(self-hosted in `vendor/`), deployed on **Vercel**. The contact form posts to a
Vercel Function (`api/contact.js`) that stores submissions in **Supabase**.

```
index.html / style.css / script.js   front end
vendor/                              gsap 3.13.0, ScrollTrigger, locomotive-scroll 3.5.4
api/contact.js                       POST /api/contact  → Supabase `contacts` table
supabase/migrations/                 SQL for the `contacts` table
vercel.json                          static deploy config (no build step)
```

## 1. Set up Supabase

1. Create a project at supabase.com (or use an existing one).
2. Open **SQL Editor** and run `supabase/migrations/20261211000000_create_contacts.sql`.
   RLS is enabled with no public policies, so only the server key can read/write.
3. From **Project Settings → API**, copy:
   - Project URL → `SUPABASE_URL`
   - the **secret** key (`sb_secret_…`) or legacy `service_role` key → `SUPABASE_SECRET_KEY`

   Never put the secret key in the front-end files.

## 2. Deploy on Vercel

1. Import this GitHub repo in Vercel. Framework preset: **Other** (`vercel.json` already sets it; no build command).
2. **Settings → Git → enable "Git LFS"**. The `.mp4` videos are stored in Git LFS;
   without this, Vercel deploys tiny pointer files and the videos won't play.
3. **Settings → Environment Variables**: add `SUPABASE_URL` and `SUPABASE_SECRET_KEY`
   (Production + Preview), then redeploy.

Submissions show up in Supabase under **Table Editor → contacts**.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in your keys
npx vercel dev               # serves the site and /api/contact
```

## Note on video sizes

`full.mp4` (~90 MB) and `shot.mp4` (~77 MB) are large for a hero/reel. Compressing
them (e.g. to ~10–15 MB with H.264 at 1080p) or moving them to Supabase Storage
will make the site load much faster.
