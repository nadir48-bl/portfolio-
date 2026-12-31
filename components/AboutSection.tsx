"use client";

import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 lg:py-24 border-t border-background/50 bg-secondary/30"
      aria-label="About"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className={cn("text-center mb-12", inView ? "animate-fade-up" : "")}>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I am a full-stack developer based in {site.location}, {site.availability.toLowerCase()}.
          </p>
        </div>

        <div className={cn("space-y-8 text-lg leading-relaxed", inView ? "animate-fade-up" : "")}>
          <p className="text-muted-foreground">
            My experience spans real-world agricultural systems, GIS/mapping
            platforms, multi-tenant SaaS architecture, and offline-first desktop
            software. I enjoy taking products from concept to production —
            designing databases, building APIs and interfaces, and shipping
            tested, maintainable code.
          </p>
          <p className="text-muted-foreground">
            On the web side, I work with Next.js (App Router), React, and
            TypeScript, with experience in MapLibre GL JS and Supercluster for
            clustered interactive maps, Tailwind CSS for UI, and tools like
            Drizzle ORM, Zod, and Sharp. On the backend, I build with Python and
            Django — including schema-isolated multi-tenant platforms
            (django-tenants), PostgreSQL, and MariaDB — deployed behind Nginx,
            Gunicorn, and Caddy.
          </p>
          <p className="text-muted-foreground">
            For desktop needs, I develop native PySide6 (Qt 6) applications with
            SQLite (WAL mode) and SQLAlchemy, including offline inventory
            systems with immutable audit logs, KPI dashboards, and CSV
            import/export. I test with Vitest, Playwright, pytest, and
            pytest-qt.
          </p>
        </div>
      </div>
    </section>
  );
}
