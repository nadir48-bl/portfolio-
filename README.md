# Nadir Bl — Developer Portfolio

A modern, responsive personal developer portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**. Features dark/light mode, mobile-first layout, accessible contrast, and subtle fade-up animations.

## 🔧 Tech stack (portfolio itself)

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19, TypeScript, Tailwind CSS v3
- **Theming:** next-themes (dark/light mode)
- **Icons:** lucide-react
- **Deploy:** Vercel (zero-config) or GitHub Pages (static export)

## 📁 Project structure

```
portfolio/
├── app/
│   ├── globals.css        # Tailwind directives + CSS variables (light/dark)
│   ├── layout.tsx         # Root layout, ThemeProvider, nav + footer
│   └── page.tsx           # Home: Hero → Projects → Skills → About → Contact
├── components/
│   ├── ThemeToggle.tsx    # Dark/light mode toggle
│   ├── Navigation.tsx     # Responsive nav + section scroll links
│   ├── Hero.tsx           # Hero section with value prop + CTAs
│   ├── ProjectCard.tsx    # Individual project card
│   ├── ProjectsSection.tsx# Grid of the 5 featured projects
│   ├── SkillsSection.tsx  # Tech stack grouped in 4 categories
│   ├── AboutSection.tsx   # Short bio
│   ├── ContactSection.tsx # Contact info + links
│   └── Footer.tsx         # Site footer
├── lib/
│   ├── utils.ts           # cn() helper (clsx + tailwind-merge)
│   └── useInView.ts       # IntersectionObserver hook for scroll animations
├── data/
│   ├── site.ts            # Site metadata (name, email, links, location)
│   └── projects.ts        # The 5 featured projects
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── README.md
```

## 🚀 Getting started

### 1. Install dependencies

```bash
cd portfolio
npm install
```

### 2. Configure your details

Edit `data/site.ts` and fill in your real name, email, and LinkedIn URL:

```ts
export const site = {
  name: "Your Full Name",          // <-- replace
  email: "you@example.com",        // <-- replace
  linkedin: "https://linkedin.com/in/you", // <-- replace
  // ...
};
```

### 3. Run locally

```bash
npm run dev
```

Open <http://localhost:3000>.

### 4. Build for production

```bash
npm run build
npm run start   # serves the production build locally
```

## ☁️ Deployment

### Option A — Vercel (recommended, zero-config)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → "Add New Project" → import the repo.
3. Framework preset: **Next.js** (detected automatically).
4. Click **Deploy**.

Your site will be live on a `*.vercel.app` domain, with automatic deploys on every push.

### Option B — GitHub Pages (static export)

Next.js 15 supports static export. In `next.config.ts`, add:

```ts
output: "export",
trailingSlash: true,
```

Then:

```bash
npm run build
```

This produces an `out/` folder. Deploy it to GitHub Pages:

1. In your repo Settings → Pages, set build source to **GitHub Actions** or upload the `out/` folder.
2. Or use the `actions/upload-pages-artifact` + `actions/deploy-pages` workflow.

> Note: With `output: "export"`, image optimization and some Next.js features behave differently. For a portfolio this is usually fine.

### Option C — Docker (self-hosted)

```bash
# uncomment `output: "standalone"` in next.config.ts, then:
docker build -t nadirbl-portfolio .
docker run -p 3000:3000 nadirbl-portfolio
```

## 🎨 Customization

- **Colors / theme:** Edit `app/globals.css` (`:root` and `.dark` CSS variables) and `tailwind.config.ts`.
- **Projects:** Edit `data/projects.ts` — add, remove, or reorder the featured projects.
- **Site info:** Edit `data/site.ts`.

## 📄 License

MIT.
