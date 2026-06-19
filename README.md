# Ram Chandra Reddy — Creative Portfolio

A creative, animated portfolio website for **Ram Chandra Reddy** (BI Developer / Data Analyst) built with **Next.js 16**, **Tailwind CSS 4**, **Framer Motion**, and **Prisma + Neon PostgreSQL**.

It ships with a hidden admin dashboard that records visitor analytics and contact-form submissions.

---

## ✨ Features

- Hero section with morphing gradient orbs, Sparkles badge, centered name + tagline
- About / Skills / Experience / Projects / Contact sections — all glassmorphic
- Interactive particle background (`data-particles.tsx`) with mouse repulsion
- Animated nav pill with section tracking (Framer Motion `layoutId`)
- Hidden admin panel at `/admin` (not linked anywhere in the UI)
- Visitor tracking (IP / UA / referrer / path) saved to Neon
- Contact form submissions saved to Neon
- Admin dashboard showing total visitors, today's visitors, and message inbox with read/unread state
- Token-based admin auth (24h expiry) stored in DB

---

## 📦 Tech Stack

| Layer        | Choice                                            |
|--------------|----------------------------------------------------|
| Framework    | Next.js 16 (App Router, TypeScript)               |
| Styling      | Tailwind CSS 4 + custom glassmorphism CSS         |
| Animation    | Framer Motion                                      |
| UI primitives| shadcn/ui + Radix UI                              |
| Database     | Neon PostgreSQL (serverless)                      |
| ORM          | Prisma 6                                          |
| Hosting      | Vercel                                             |

---

## 🚀 Quick Start (Local)

```bash
# 1. Install deps
npm install

# 2. Configure env
cp .env.example .env.local
#   then edit .env.local with your Neon URLs + admin credentials

# 3. Create the DB tables on Neon
npx prisma db push

# 4. Generate Prisma client
npx prisma generate

# 5. Run dev server
npm run dev
```

Open http://localhost:3000 — your portfolio is live.
Open http://localhost:3000/admin — login with the credentials you set in `.env.local`.

---

## 🗄️ Connecting a Neon Database

1. Go to **https://neon.tech** and sign up (free tier = 0.5 GB storage).
2. Click **Create Project** → name it `ram-portfolio` → pick the region closest to you.
3. On the project dashboard, open the **Connection Details** panel. You'll see two connection strings:
   - **Pooled** (port `5432`, host starts with `ep-...pooler...`) → use as `DATABASE_URL`
   - **Direct** (host starts with `ep-...`) → use as `DIRECT_URL`
4. Both must end with `?sslmode=require`.
5. Paste them into `.env.local` (and later into Vercel's Environment Variables).

Example:
```env
DATABASE_URL="postgresql://neondb_owner:npg_xxxxx@ep-cool-name-pooler-12345.us-east-2.aws.neon.tech/neondb?sslmode=require"
DIRECT_URL="postgresql://neondb_owner:npg_xxxxx@ep-cool-name-12345.us-east-2.aws.neon.tech/neondb?sslmode=require"
ADMIN_USERNAME="ramadmin"
ADMIN_PASSWORD="Ram@Secure2024!"
```

After saving the env, run once:
```bash
npx prisma db push     # creates Visitor / ContactMessage / AdminSession tables
npx prisma generate    # regenerates the Prisma client
```

---

## ▲ Deploying to Vercel

### Option A — via GitHub (recommended)

1. Push this project to a GitHub repo.
2. Go to **https://vercel.com** → **Add New Project** → import the repo.
3. Vercel auto-detects Next.js — leave defaults.
4. Expand **Environment Variables** and add all 4 keys from `.env.local`:
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
5. Click **Deploy**. You'll get a URL like `https://ram-portfolio-xxxx.vercel.app`.
6. After the first deploy, run once from your local machine (so the tables are created on Neon):
   ```bash
   # with the same DATABASE_URL / DIRECT_URL exported in your shell
   npx prisma db push
   npx prisma generate
   ```

### Option B — via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel            # preview deploy
vercel env add DATABASE_URL
vercel env add DIRECT_URL
vercel env add ADMIN_USERNAME
vercel env add ADMIN_PASSWORD
vercel --prod     # production deploy
```

---

## 🔐 Accessing the Admin Panel

- URL: `https://YOUR-DOMAIN/admin`
- The route is intentionally NOT linked anywhere on the public site.
- Login with the `ADMIN_USERNAME` / `ADMIN_PASSWORD` you set in env.
- Sessions live for 24 hours, then you must log in again.
- The dashboard shows:
  - Total visitors
  - Today's visitors
  - Unread message count
  - Messages table (name, email, subject, date, read/unread, mark-as-read action)

---

## 🛠️ Editing Content

All copy lives in the section components — no CMS needed:

| Section     | File                                    |
|-------------|------------------------------------------|
| Hero        | `src/components/hero-section.tsx`        |
| About       | `src/components/about-section.tsx`       |
| Skills      | `src/components/skills-section.tsx`      |
| Experience  | `src/components/experience-section.tsx`  |
| Projects    | `src/components/projects-section.tsx`    |
| Contact     | `src/components/contact-section.tsx`     |
| Footer      | `src/components/footer-section.tsx`      |
| Particles   | `src/components/data-particles.tsx`      |
| Navbar      | `src/components/navbar.tsx`              |

Edit → push to GitHub → Vercel auto-deploys.

---

## 📁 Project Structure

```
.
├── prisma/
│   └── schema.prisma              # Visitor / ContactMessage / AdminSession
├── public/
│   ├── logo.svg
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx               # home (composes all sections)
│   │   ├── globals.css            # glassmorphism + animations
│   │   ├── admin/page.tsx         # hidden admin dashboard
│   │   └── api/
│   │       ├── track/route.ts                 # POST visitor tracking
│   │       ├── contact/route.ts               # POST contact form
│   │       └── admin/
│   │           ├── login/route.ts             # POST admin login
│   │           ├── stats/route.ts             # GET  dashboard stats
│   │           └── messages/[id]/read/route.ts# PATCH mark message read
│   ├── components/
│   │   ├── *.tsx                  # 9 section components + ui/ shadcn
│   ├── hooks/
│   │   ├── use-toast.ts
│   │   └── use-mobile.ts
│   └── lib/
│       ├── db.ts                  # Prisma client singleton
│       └── utils.ts
├── .env.example
├── components.json
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🔒 Security Notes

- `.env*` files are git-ignored — never commit them.
- The `/admin` route is not discoverable from the public UI.
- All admin API routes require a valid Bearer token from `AdminSession`.
- Tokens are single-use random UUIDs stored in the DB, expiring after 24h.
- Always change `ADMIN_PASSWORD` from its default before deploying.

---

## ❓ Troubleshooting

| Symptom | Fix |
|---------|-----|
| Build fails on Vercel | Ensure all 4 env vars are set in Vercel dashboard. |
| `PrismaClientInitializationError` | Verify `DATABASE_URL` ends with `?sslmode=require` and `npx prisma db push` has been run. |
| Admin login returns 401 | Check `ADMIN_USERNAME` / `ADMIN_PASSWORD` env vars are set on Vercel. |
| Contact form doesn't submit | Check Vercel function logs; confirm `ContactMessage` table exists. |
| Particles not visible | Browser may be in reduced-motion mode; particles use `requestAnimationFrame`. |

---

Built for Ram Chandra Reddy — happy deploying! 🚀
