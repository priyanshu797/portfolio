# Priyanshu Shukla — AI Engineer Portfolio

A premium personal portfolio website. Clean editorial design with an interactive journey portal, project case studies, AI Lab architecture viewer, and contact form.

## Stack

- **Next.js 14** (App Router, static export)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — page transitions, scroll animations, micro-interactions
- **Lucide React** — icons
- **next/font** — self-hosted Google Fonts (Cormorant Garamond + Inter)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Build for production

```bash
npm run build
npm start
```

---

## Personalisation

All content lives in `/src/data/`. You never need to touch page components to update your info.

| File | What to edit |
|------|-------------|
| `src/data/profile.ts` | Name, email, GitHub, LinkedIn, tagline, stats |
| `src/data/projects.ts` | Project details, links, descriptions, architecture type |
| `src/data/skills.ts` | Skill categories and individual skills |
| `src/data/experience.ts` | Work experience timeline entries |
| `src/data/education.ts` | Education details |

### Add your resume

Place your resume PDF at:

```
public/resume/Priyanshu-Shukla-Resume.pdf
```

The navbar Resume button and contact page download link both point to this path automatically.

### Add project images

Place images at `public/images/projects/`:

```
public/images/projects/centrix-support.jpg
public/images/projects/aura-assistant.jpg
public/images/projects/cleansera.jpg
public/images/projects/hybrid-rag.jpg
```

Recommended size: 1200×800px.

### Update real links

In `src/data/profile.ts`, replace all placeholder values:

```ts
email: "your.real@email.com",
github: "https://github.com/your-username",
linkedin: "https://linkedin.com/in/your-profile",
```

In `src/data/projects.ts`, add `demoUrl`, `videoUrl`, and `githubUrl` for each project once available.

---

## Deployment on Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js.

### Option B — Vercel Dashboard

1. Push the project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Framework preset will auto-detect as **Next.js**
5. Click **Deploy**

No environment variables are required for the base portfolio.

### Custom domain

After deployment, add your domain in the Vercel project settings under **Domains**.

Update the `url` field in the OpenGraph metadata (`src/app/layout.tsx`) and sitemap (`src/app/sitemap.ts`) to match your real domain.

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (Navbar, Footer, fonts, metadata)
│   ├── page.tsx            # Homepage
│   ├── about/page.tsx
│   ├── projects/
│   │   ├── page.tsx        # All projects listing
│   │   └── [slug]/page.tsx # Individual project case study
│   ├── lab/page.tsx        # AI Lab interactive viewer
│   ├── contact/page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── not-found.tsx
│   └── loading.tsx
│
├── components/
│   ├── layout/             # Navbar, Footer, PageTransition
│   ├── home/               # HeroSection, JourneyPortal, MobileJourney, FeaturedProjects
│   ├── about/              # AboutContent (skills, experience, education)
│   ├── projects/           # ProjectsContent, ProjectDetail, ArchitectureDiagram
│   ├── lab/                # LabContent
│   ├── contact/            # ContactContent (form with validation)
│   └── ui/                 # AnimateIn, Tag (shared primitives)
│
├── data/                   # All content — edit these to update the portfolio
│   ├── profile.ts
│   ├── projects.ts
│   ├── skills.ts
│   ├── experience.ts
│   └── education.ts
│
└── lib/
    └── utils.ts            # cn() helper

public/
├── favicon.svg
├── resume/                 # Place Priyanshu-Shukla-Resume.pdf here
└── images/projects/        # Place project images here
```

---

## Features

- **Interactive Journey Portal** — circular navigation nodes on the homepage hero, each linking to a section
- **Mobile Journey** — vertical card-based navigation on small screens
- **Project Case Studies** — dedicated pages with problem/solution/architecture/features sections
- **Architecture Diagrams** — clean SVG flow diagrams for RAG, Hybrid RAG, Agent, and Data AI patterns
- **AI Lab** — sidebar-driven interactive architecture notebook
- **Contact Form** — client-side validation, accessible error messages, copy-email button
- **Page Transitions** — Framer Motion fade/slide between routes
- **Scroll Animations** — elements animate in as they enter the viewport
- **SEO** — metadata, Open Graph, Twitter cards, sitemap, robots
- **Accessibility** — semantic HTML, ARIA labels, visible focus states, skip-to-content link, reduced-motion support
- **Zero broken links** — missing demo/GitHub URLs are handled gracefully (buttons simply don't render)
