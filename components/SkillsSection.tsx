"use client";

import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/utils";

const skillGroups = [
  {
    title: "Frontend & UI",
    skills: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "MapLibre GL JS",
      "Supercluster",
      "GSAP (ScrollTrigger)",
      "Lenis",
      "Sharp",
      "Zod",
    ],
  },
  {
    title: "Backend & Databases",
    skills: [
      "Python",
      "Django",
      "PostgreSQL",
      "MariaDB",
      "Drizzle ORM",
      "django-tenants",
      "Payload CMS",
      "SQLAlchemy 2.0",
      "SQLite (WAL mode)",
      "Argon2id session auth",
    ],
  },
  {
    title: "Desktop & Tooling",
    skills: [
      "PySide6 (Qt 6)",
      "Nginx",
      "Gunicorn",
      "Caddy",
      "Git",
      "CSV import/export",
    ],
  },
  {
    title: "Testing & Deployment",
    skills: [
      "Vitest",
      "Playwright",
      "pytest",
      "pytest-qt",
      "Automated backups",
      "CI/CD",
    ],
  },
];

export function SkillsSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 lg:py-24"
      aria-label="Skills & Tech Stack"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={cn("text-center mb-16", inView ? "animate-fade-up" : "")}>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Skills & Tech Stack
          </h2>
          <p className="text-muted-foreground">
            Grouped by domain, based strictly on the technologies used across my
            projects.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
                <span className="text-primary" aria-hidden="true">▹</span>
                {group.title}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
