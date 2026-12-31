"use client";

import Link from "next/link";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/useInView";

export function Hero() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={cn("text-center lg:text-left", inView ? "animate-fade-up" : "")}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-accent text-accent-foreground text-xs font-medium uppercase tracking-wider mb-6">
            {site.location} • {site.availability}
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            {site.name}<br />
            <span className="text-primary">{site.role}</span>
          </h1>
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl lg:max-w-none leading-relaxed">
            I build production-grade full-stack web applications with Next.js and
            TypeScript, Python/Django platforms (including multi-tenant SaaS and
            agricultural operations systems), GIS/mapping platforms, and offline-first
            desktop tools with PySide6.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
            >
              View Projects <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium text-foreground shadow-sm hover:bg-accent transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Contact chips row */}
        <div className="mt-12 lg:mt-16 flex flex-col sm:flex-row sm:items-center sm:justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            {site.email}
          </a>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            GitHub: {site.github}
          </a>
        </div>
      </div>

      {/* Decorative subtle glow (visual interest, no semantic content) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
    </section>
  );
}
