"use client";

import Link from "next/link";
import { ExternalLink, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/useInView";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <article
      ref={ref}
      className={cn(
        "group relative flex flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all hover:border-primary/30 hover:shadow-md",
        inView ? "animate-fade-up" : "",
      )}
    >
      <div className="mb-4 flex items-start gap-3">
        <span className="inline-flex items-center rounded-md border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          {project.badge}
        </span>
        <Lock className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
      </div>

      <h3
        className="text-xl font-semibold tracking-tight mb-2 group-hover:text-primary transition-colors"
      >
        {project.title}
      </h3>

      <p className="text-sm text-muted-foreground mb-5 leading-relaxed line-clamp-3">
        {project.summary}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-md border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground transition-colors group-hover:border-primary/50"
          >
            {tag}
          </span>
        ))}
      </div>

      <Link
        href={site.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-auto rounded-lg border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground shadow-sm hover:bg-accent transition-colors"
      >
        {project.linkText} <ExternalLink className="ml-1.5 w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </article>
  );
}
