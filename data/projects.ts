export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  repo: string;
  badge: string;
  impact?: string;
  linkText: string;
}

/**
 * Featured projects.
 * All repositories are private, so cards link to the GitHub profile where
 * access can be requested, and carry a "Private Repository / Case Study" badge
 * instead of a broken public repo link.
 */
export const projects: Project[] = [
  {
    id: "comision-web-site",
    title: "Interactive Territorial & Infrastructure Map",
    summary:
      "Operational field-survey web platform and authenticated editorial desk mapping 497+ proximity centres, concrete/metallic silos, and regional units across Algeria.",
    description:
      "A Next.js 16 (App Router) field-survey web platform with an authenticated editorial desk. It maps 497+ proximity centres, concrete and metallic silos, and regional units across Algeria using clustered interactive markers (MapLibre GL JS + Supercluster), with search/filtering and image plates. Built with Argon2id session authentication, Zod validation, and Sharp image processing, covered by Vitest and Playwright.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL 17",
      "Drizzle ORM",
      "MapLibre GL JS",
      "Supercluster",
      "Tailwind CSS v4",
      "Zod",
      "Sharp",
      "Vitest",
      "Playwright",
    ],
    repo: "comision-web-site",
    badge: "Private Repository / Case Study",
    impact: "497+ mapped infrastructure points across Algeria",
    linkText: "View Case Study",
  },
  {
    id: "GSQR-SaaS",
    title: "GSQR Multi-Tenant SaaS",
    summary:
      "Single-codebase, schema-isolated multi-tenant SaaS platform for agricultural silo and warehouse organizations.",
    description:
      "A platform owner control panel with per-tenant subdomains, schema-isolated databases (django-tenants), and automated backups. Each tenant organization gets an isolated, secure instance while sharing a single codebase. Built with Python, Django 6.1, PostgreSQL, Gunicorn behind Caddy, and tested with pytest.",
    tech: [
      "Python",
      "Django 6.1",
      "PostgreSQL",
      "django-tenants",
      "Gunicorn",
      "Caddy",
      "pytest",
    ],
    repo: "GSQR-SaaS",
    badge: "Private Repository / Case Study",
    impact: "Schema-isolated multi-tenancy with automated backups",
    linkText: "View Case Study",
  },
  {
    id: "GSQR",
    title: "GSQR Desktop & Web Operations Suite",
    summary:
      "Hybrid desktop + web internal management system for agricultural silos and warehouses.",
    description:
      "Internal management system covering phytosanitary treatments, silo temperature heatmaps, reception/weighing tickets, compliance, mill operations, and stock tracking. Hybrid architecture with a PySide6 desktop application and a Django web frontend, served via Nginx and Gunicorn with MariaDB.",
    tech: [
      "Python 3.10+",
      "PySide6 (Desktop)",
      "Django (Web)",
      "MariaDB",
      "Nginx",
      "Gunicorn",
    ],
    repo: "GSQR",
    badge: "Private Repository / Case Study",
    impact: "Hybrid desktop + web operations suite for silo & warehouse management",
    linkText: "View Case Study",
  },
  {
    id: "ccls-relizane",
    title: "CCLS Relizane Institutional Website",
    summary:
      "High-performance, RTL-first Arabic institutional landing page for CCLS Relizane, a grain & dry-legumes cooperative under OAIC.",
    description:
      "An editorial-design Arabic landing page with smooth scroll animations (GSAP ScrollTrigger + Lenis), a news slideshow, and dual static/Node.js deployment support. Built for high performance with Next.js 16, TypeScript, Tailwind CSS v4, Payload CMS, Vitest, and Playwright.",
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "GSAP (ScrollTrigger)",
      "Lenis",
      "Payload CMS",
      "Vitest",
      "Playwright",
    ],
    repo: "ccls-relizane",
    badge: "Private Repository / Case Study",
    impact: "RTL-first Arabic institutional landing page",
    linkText: "View Case Study",
  },
  {
    id: "AnimalerieAps",
    title: "ZoOLuX Les CaStOoR — Pet Shop Inventory App",
    summary:
      "100% offline native desktop inventory management software for pet shop operations.",
    description:
      "Offline-first native desktop application with a KPI dashboard, expiration and low-stock alerts, a supplier directory, an immutable stock-movement audit log, CSV import/export, and light/dark themes. Built with Python 3.11+, PySide6 (Qt 6), SQLAlchemy 2.0, and SQLite in WAL mode, tested with pytest and pytest-qt.",
    tech: [
      "Python 3.11+",
      "PySide6 (Qt 6)",
      "SQLAlchemy 2.0",
      "SQLite (WAL mode)",
      "pytest",
      "pytest-qt",
    ],
    repo: "AnimalerieAps",
    badge: "Private Repository / Case Study",
    impact: "100% offline desktop inventory app with immutable audit log",
    linkText: "View Case Study",
  },
];
